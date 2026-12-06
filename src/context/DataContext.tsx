import React, { createContext, useContext, useState, useEffect } from 'react';
import { Project, ProjectStatus, Service, BlogPost, FaqItem, Statistic, CompanyInfo, ProjectInquiry, PageType } from '../types';
import {
  initialCompanyInfo,
  initialProjects,
  initialServices,
  initialStatistics,
  initialFaqs,
  initialBlogs
} from '../data/initialData';
import { db, testFirestoreConnection, estimateDocBytes, MAX_DOC_BYTES, describeSaveError, withTimeout } from '../lib/firebase';
import { resolveRoute, getRedirect, PAGE_PATHS, LEGACY_HASHES } from '../seo/meta.js';
import {
  collection,
  addDoc,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot
} from 'firebase/firestore';

interface DataContextType {
  companyInfo: CompanyInfo;
  projects: Project[];
  services: Service[];
  statistics: Statistic[];
  faqs: FaqItem[];
  blogs: BlogPost[];
  inquiries: ProjectInquiry[];
  currentPage: PageType;
  currentPath: string;
  currentRoute: ReturnType<typeof resolveRoute>;
  navigate: (path: string) => void;
  isAdminOpen: boolean;
  isAdminAuthenticated: boolean;
  activeProjectModal: Project | null;
  activeServiceModal: Service | null;
  activeBlogModal: BlogPost | null;
  setCurrentPage: (page: PageType) => void;
  setIsAdminOpen: (open: boolean) => void;
  setActiveProjectModal: (project: Project | null) => void;
  setActiveServiceModal: (service: Service | null) => void;
  setActiveBlogModal: (blog: BlogPost | null) => void;
  loginAdmin: (password: string) => boolean;
  logoutAdmin: () => void;
  updateCompanyInfo: (info: Partial<CompanyInfo>) => Promise<void>;
  addProject: (project: Omit<Project, 'id'>) => Promise<void>;
  updateProject: (id: string, project: Partial<Project>) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  updateService: (id: string, service: Partial<Service>) => Promise<void>;
  addBlog: (blog: Omit<BlogPost, 'id'>) => Promise<void>;
  updateBlog: (id: string, blog: Partial<BlogPost>) => Promise<void>;
  deleteBlog: (id: string) => Promise<void>;
  updateStatistic: (id: string, stat: Partial<Statistic>) => void;
  saveStatistics: () => Promise<void>;
  addInquiry: (inquiry: Omit<ProjectInquiry, 'id' | 'createdAt' | 'status'>) => Promise<void>;
  updateInquiryStatus: (id: string, status: 'New' | 'Contacted' | 'Closed') => Promise<void>;
  deleteInquiry: (id: string) => Promise<void>;
  resetToDefaults: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'modern_innovix_data_v1';

// SHA-256 digest of the Super Admin password so plaintext never appears in client code.
const SUPER_ADMIN_PASSWORD_HASH = '9e158f3373d26488c316c7759bce4a083fff2d7b4d0e0fe3bd7a1b4ba413a3e3';

function sha256Hex(input: string): string {
  const rightRotate = (value: number, amount: number) => (value >>> amount) | (value << (32 - amount));
  const maxWord = Math.pow(2, 32);
  let result = '';
  const words: number[] = [];
  const bytes = new TextEncoder().encode(input);
  const bitLength = bytes.length * 8;
  let hash: number[] = [];
  const k: number[] = [];
  let primeCounter = 0;
  const isComposite: Record<number, number> = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
      hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
    }
  }
  const padded = Array.from(bytes);
  padded.push(0x80);
  while (padded.length % 64 !== 56) padded.push(0);
  for (let i = 0; i < padded.length; i += 4) {
    words.push((padded[i] << 24) | (padded[i + 1] << 16) | (padded[i + 2] << 8) | padded[i + 3]);
  }
  words.push(Math.floor(bitLength / maxWord) | 0);
  words.push(bitLength | 0);
  for (let j = 0; j < words.length; j += 16) {
    const w = words.slice(j, j + 16);
    const oldHash = hash.slice(0, 8);
    hash = hash.slice(0, 8);
    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15], w2 = w[i - 2];
      const a = hash[0], e = hash[4];
      const temp1 =
        hash[7] +
        (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
        ((e & hash[5]) ^ (~e & hash[6])) +
        k[i] +
        (w[i] =
          i < 16
            ? w[i]
            : (w[i - 16] +
                (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                w[i - 7] +
                (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
              0);
      const temp2 =
        (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
        ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
      hash = [(temp1 + temp2) | 0].concat(hash);
      hash[4] = (hash[4] + temp1) | 0;
    }
    for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
  }
  for (let i = 0; i < 8; i++) {
    for (let j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += (b < 16 ? '0' : '') + b.toString(16);
    }
  }
  return result;
}

/** Throws a readable error if a record would exceed Firestore's 1 MiB document limit. */
function assertFitsInOneDoc(data: unknown, what: string) {
  const bytes = estimateDocBytes(data);
  if (bytes > MAX_DOC_BYTES) {
    const kb = Math.round(bytes / 1024);
    throw new Error(
      `This ${what} is ${kb} KB, but one record can hold at most ${Math.round(MAX_DOC_BYTES / 1024)} KB. ` +
      'Remove some photos or use smaller images, then save again.'
    );
  }
}

/** Runs a Firestore write and rethrows any failure as a readable Error. */
async function persist<T>(write: () => Promise<T>): Promise<T> {
  try {
    return await withTimeout(write());
  } catch (err) {
    console.error('Firestore save failed:', err);
    throw new Error(describeSaveError(err));
  }
}

const trimStr = (v: unknown) => (typeof v === 'string' ? v.trim() : v);

function cleanProject(p: Partial<Project>): Partial<Project> {
  const out: Partial<Project> = { ...p };
  delete (out as { id?: string }).id;
  (['title', 'category', 'websiteUrl', 'appStoreUrl', 'playStoreUrl', 'description', 'fullDescription', 'mockupUrl', 'awardText'] as const)
    .forEach((k) => { if (out[k] !== undefined) (out as Record<string, unknown>)[k] = trimStr(out[k]); });
  if (out.featureTags) out.featureTags = out.featureTags.map((t) => t.trim()).filter(Boolean);
  if (out.galleryUrls) out.galleryUrls = out.galleryUrls.filter(Boolean);
  return out;
}

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo>(initialCompanyInfo);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [services, setServices] = useState<Service[]>(initialServices);
  const [statistics, setStatistics] = useState<Statistic[]>(initialStatistics);
  const [faqs, setFaqs] = useState<FaqItem[]>(initialFaqs);
  const [blogs, setBlogs] = useState<BlogPost[]>(initialBlogs);
  const [inquiries, setInquiries] = useState<ProjectInquiry[]>([]);

  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    // Upgrade legacy hash links such as /#services to /services before first render.
    const hash = window.location.hash.replace('#', '') as keyof typeof LEGACY_HASHES;
    if (window.location.pathname === '/' && LEGACY_HASHES[hash]) {
      window.history.replaceState(null, '', LEGACY_HASHES[hash]);
      return LEGACY_HASHES[hash];
    }
    return getRedirect(window.location.pathname) || window.location.pathname;
  });
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(false);

  const [activeProjectModal, setActiveProjectModal] = useState<Project | null>(null);
  const [activeServiceModal, setActiveServiceModal] = useState<Service | null>(null);
  const [activeBlogModal, setActiveBlogModal] = useState<BlogPost | null>(null);

  // Test Firestore Connection on mount
  useEffect(() => {
    testFirestoreConnection().catch((err) => {
      console.warn('Firebase connection check:', err);
    });
  }, []);

  // Listen to Firestore real-time collections (inquiries, projects, blogs, services, site_settings)
  useEffect(() => {
    const unsubs: (() => void)[] = [];

    // Site Settings real-time snapshot
    try {
      const unsubSiteSettings = onSnapshot(
        doc(db, 'site_settings', 'general'),
        (docSnap) => {
          if (docSnap.exists()) {
            const { statistics: remoteStats, ...remoteInfo } = docSnap.data() as Partial<CompanyInfo> & { statistics?: Statistic[] };
            setCompanyInfo((prev) => ({
              ...prev,
              ...remoteInfo
            }));
            if (Array.isArray(remoteStats) && remoteStats.length > 0) {
              setStatistics(remoteStats);
            }
          }
        },
        (error) => {
          console.warn('Firestore site_settings listener note:', error);
        }
      );
      unsubs.push(unsubSiteSettings);
    } catch (e) {
      console.warn('Unable to attach site_settings snapshot:', e);
    }

    // Services snapshot
    try {
      const unsubServices = onSnapshot(
        collection(db, 'services'),
        (snapshot) => {
          if (!snapshot.empty) {
            const remoteServices: Service[] = snapshot.docs.map((d) => {
              const data = d.data();
              return {
                id: d.id,
                number: data.number || '01',
                title: data.title || '',
                subtitle: data.subtitle || '',
                description: data.description || '',
                fullDescription: data.fullDescription || '',
                features: Array.isArray(data.features) ? data.features : [],
                benefits: Array.isArray(data.benefits) ? data.benefits : [],
                techStack: Array.isArray(data.techStack) ? data.techStack : [],
                processSteps: Array.isArray(data.processSteps) ? data.processSteps : [],
                estimatedTimeline: data.estimatedTimeline || '',
                iconName: data.iconName || 'Code2',
                galleryUrls: Array.isArray(data.galleryUrls) ? data.galleryUrls : []
              };
            });
            setServices(remoteServices);
          }
        },
        (error) => {
          console.warn('Firestore services listener note:', error);
        }
      );
      unsubs.push(unsubServices);
    } catch (e) {
      console.warn('Unable to attach services snapshot:', e);
    }

    // Projects snapshot
    try {
      const unsubProjects = onSnapshot(
        collection(db, 'projects'),
        (snapshot) => {
          if (!snapshot.empty) {
            const remoteProjects: Project[] = snapshot.docs.map((d) => {
              const data = d.data();
              return {
                id: d.id,
                title: data.title || '',
                category: data.category || '',
                websiteUrl: data.websiteUrl || data.liveUrl || '',
                appStoreUrl: data.appStoreUrl || '',
                playStoreUrl: data.playStoreUrl || '',
                description: data.description || '',
                fullDescription: data.fullDescription || '',
                featureTags: Array.isArray(data.featureTags) ? data.featureTags : (Array.isArray(data.technologies) ? data.technologies : []),
                status: (data.status as ProjectStatus) || 'Live',
                mockupUrl: data.mockupUrl || '',
                galleryUrls: Array.isArray(data.galleryUrls) ? data.galleryUrls : [],
                awardText: data.awardText || '',
                createdAt: typeof data.createdAt === 'string' ? data.createdAt : ''
              };
            });
            // Newest first; older records without a date go last.
            remoteProjects.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
            setProjects(remoteProjects);
          }
        },
        (error) => {
          console.warn('Firestore projects listener note:', error);
        }
      );
      unsubs.push(unsubProjects);
    } catch (e) {
      console.warn('Unable to attach projects snapshot:', e);
    }

    // Blogs snapshot
    try {
      const unsubBlogs = onSnapshot(
        collection(db, 'blog_posts'),
        (snapshot) => {
          if (!snapshot.empty) {
            const remoteBlogs: BlogPost[] = snapshot.docs.map((d) => {
              const data = d.data();
              return {
                id: d.id,
                title: data.title || '',
                category: data.category || '',
                readTime: data.readTime || '5 min read',
                date: data.date || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                shortDescription: data.shortDescription || data.excerpt || '',
                content: data.content || '',
                imageUrl: data.imageUrl || '',
                galleryUrls: Array.isArray(data.galleryUrls) ? data.galleryUrls : [],
                published: data.published !== undefined ? Boolean(data.published) : true,
                createdAt: typeof data.createdAt === 'string' ? data.createdAt : ''
              };
            });
            remoteBlogs.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
            setBlogs(remoteBlogs);
          }
        },
        (error) => {
          console.warn('Firestore blogs listener note:', error);
        }
      );
      unsubs.push(unsubBlogs);
    } catch (e) {
      console.warn('Unable to attach blogs snapshot:', e);
    }

    return () => {
      unsubs.forEach((unsub) => unsub());
    };
  }, []);

  // Customer enquiries contain personal data: only listen while an admin is signed in.
  useEffect(() => {
    if (!isAdminAuthenticated) return;
    const unsubs: (() => void)[] = [];
    try {
      const unsubInquiries = onSnapshot(
        collection(db, 'inquiries'),
        (snapshot) => {
          const remoteInquiries: ProjectInquiry[] = snapshot.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              fullName: data.fullName || '',
              email: data.email || '',
              phone: data.phone || '',
              company: data.company || '',
              service: data.service || '',
              budget: data.budget || '',
              details: data.details || '',
              createdAt: data.createdAt ? new Date(data.createdAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              }) : new Date().toLocaleDateString(),
              status: data.status || 'New'
            };
          });
          setInquiries(remoteInquiries);
        },
        (error) => {
          console.warn('Firestore inquiries listener note:', error);
        }
      );
      unsubs.push(unsubInquiries);
    } catch (e) {
      console.warn('Unable to attach inquiries snapshot:', e);
    }

    return () => unsubs.forEach((u) => u());
  }, [isAdminAuthenticated]);

  // Path-based routing (/services, /blog/<slug>, ...). Real URLs are crawlable,
  // unlike the old #hash navigation.
  useEffect(() => {
    const onPop = () => setCurrentPath(window.location.pathname);
    // Old in-page links like href="#services" on an already-open page.
    const onHash = () => {
      const hash = window.location.hash.replace('#', '') as keyof typeof LEGACY_HASHES;
      if (window.location.pathname === '/' && LEGACY_HASHES[hash]) {
        window.history.replaceState(null, '', LEGACY_HASHES[hash]);
        setCurrentPath(LEGACY_HASHES[hash]);
        window.scrollTo({ top: 0 });
      }
    };
    window.addEventListener('popstate', onPop);
    window.addEventListener('hashchange', onHash);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('hashchange', onHash);
    };
  }, []);

  const navigate = (path: string) => {
    const url = new URL(path, window.location.origin);
    if (url.origin !== window.location.origin) {
      window.location.href = path;
      return;
    }
    if (url.pathname + url.hash !== window.location.pathname + window.location.hash) {
      window.history.pushState(null, '', url.pathname + url.hash);
    }
    setCurrentPath(url.pathname);
    setActiveServiceModal(null);
    setActiveBlogModal(null);
    setActiveProjectModal(null);
    if (url.hash) {
      requestAnimationFrame(() => document.querySelector(url.hash)?.scrollIntoView({ behavior: 'smooth' }));
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const setCurrentPage = (page: PageType) => {
    const target = (PAGE_PATHS as Record<string, string>)[page] || '/';
    navigate(target);
  };

  const currentRoute = resolveRoute(currentPath, blogs);
  const currentPage = currentRoute.page as PageType;

  // Load from local storage on mount as fallback
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.companyInfo) setCompanyInfo(parsed.companyInfo);
        if (parsed.projects) setProjects(parsed.projects);
        if (parsed.services) setServices(parsed.services);
        if (parsed.statistics) setStatistics(parsed.statistics);
        if (parsed.faqs) setFaqs(parsed.faqs);
        if (parsed.blogs) setBlogs(parsed.blogs);
      }
    } catch (e) {
      console.error('Failed to parse local storage state', e);
    }
  }, []);

  // Save to local storage on state updates safely
  useEffect(() => {
    const safeSave = () => {
      try {
        const stateToSave = {
          companyInfo,
          projects,
          services,
          statistics,
          faqs,
          blogs
        };
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(stateToSave));
      } catch {
        try {
          const strippedProjects = projects.map((p) => ({
            ...p,
            mockupUrl: p.mockupUrl.startsWith('data:') ? 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop' : p.mockupUrl
          }));
          const strippedBlogs = blogs.map((b) => ({
            ...b,
            imageUrl: b.imageUrl.startsWith('data:') ? 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop' : b.imageUrl
          }));
          const fallbackState = {
            companyInfo: {
              ...companyInfo,
              logoUrl: companyInfo.logoUrl?.length && companyInfo.logoUrl.length > 500000 ? '' : companyInfo.logoUrl
            },
            projects: strippedProjects,
            services,
            statistics,
            faqs,
            blogs: strippedBlogs
          };
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(fallbackState));
        } catch {
          console.warn('Storage quota exceeded, preserving active memory state');
        }
      }
    };

    safeSave();
  }, [companyInfo, projects, services, statistics, faqs, blogs]);

  // Super Admin password authentication (works across all browsers & domains)
  const loginAdmin = (password: string): boolean => {
    const trimmed = password.trim();
    if (!trimmed) return false;
    if (sha256Hex(trimmed) === SUPER_ADMIN_PASSWORD_HASH) {
      setIsAdminAuthenticated(true);
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminAuthenticated(false);
    setInquiries([]);
  };

  // Company Info Update (Live Firestore Sync). Throws if the save fails.
  const updateCompanyInfo = async (info: Partial<CompanyInfo>) => {
    const previous = companyInfo;
    const next = { ...companyInfo, ...info };
    assertFitsInOneDoc(next, 'company profile (logo, photos and galleries together)');
    setCompanyInfo(next);
    try {
      await persist(() => setDoc(doc(db, 'site_settings', 'general'), info, { merge: true }));
    } catch (err) {
      // Roll back only the fields this call changed.
      setCompanyInfo((cur) => {
        const restored = { ...cur };
        (Object.keys(info) as (keyof CompanyInfo)[]).forEach((k) => {
          (restored as Record<string, unknown>)[k] = previous[k];
        });
        return restored;
      });
      throw err;
    }
  };

  // Services CRUD
  const updateService = async (id: string, serviceData: Partial<Service>) => {
    const { id: _ignored, ...data } = serviceData;
    const existing = services.find((s) => s.id === id);
    assertFitsInOneDoc({ ...existing, ...data }, 'service');
    await persist(() => setDoc(doc(db, 'services', id), data, { merge: true }));
    setServices((prev) => prev.map((s) => (s.id === id ? { ...s, ...data } : s)));
  };

  // Projects CRUD. The Firestore listener updates the list on screen;
  // these functions wait for the server and throw a readable error on failure.
  const addProject = async (project: Omit<Project, 'id'>) => {
    const data = { ...cleanProject(project), createdAt: new Date().toISOString() };
    assertFitsInOneDoc(data, 'project');
    const ref = doc(collection(db, 'projects'));
    await persist(() => setDoc(ref, data));
  };

  const updateProject = async (id: string, project: Partial<Project>) => {
    const data = cleanProject(project);
    delete (data as { createdAt?: string }).createdAt;
    const existing = projects.find((p) => p.id === id);
    assertFitsInOneDoc({ ...existing, ...data }, 'project');
    await persist(() => setDoc(doc(db, 'projects', id), data, { merge: true }));
  };

  const deleteProject = async (id: string) => {
    await persist(() => deleteDoc(doc(db, 'projects', id)));
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  // Blogs CRUD
  const addBlog = async (blog: Omit<BlogPost, 'id'>) => {
    const data = { ...blog, title: blog.title.trim(), createdAt: new Date().toISOString() };
    assertFitsInOneDoc(data, 'article');
    const ref = doc(collection(db, 'blog_posts'));
    await persist(() => setDoc(ref, data));
  };

  const updateBlog = async (id: string, blog: Partial<BlogPost>) => {
    const { id: _ignored, createdAt: _created, ...data } = blog;
    if (typeof data.title === 'string') data.title = data.title.trim();
    const existing = blogs.find((b) => b.id === id);
    assertFitsInOneDoc({ ...existing, ...data }, 'article');
    await persist(() => setDoc(doc(db, 'blog_posts', id), data, { merge: true }));
  };

  const deleteBlog = async (id: string) => {
    await persist(() => deleteDoc(doc(db, 'blog_posts', id)));
    setBlogs((prev) => prev.filter((b) => b.id !== id));
  };

  // Statistics: edited locally, saved with saveStatistics().
  const updateStatistic = (id: string, stat: Partial<Statistic>) => {
    setStatistics((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...stat } : s))
    );
  };

  const saveStatistics = async () => {
    const clean = statistics.map(({ id, value, label, description, visible }) => ({
      id, value: value.trim(), label: label.trim(), description: description || '', visible: Boolean(visible)
    }));
    await persist(() => setDoc(doc(db, 'site_settings', 'general'), { statistics: clean }, { merge: true }));
  };

  // Inquiries
  const addInquiry = async (inquiryData: Omit<ProjectInquiry, 'id' | 'createdAt' | 'status'>) => {
    const ref = doc(collection(db, 'inquiries'));
    await persist(() => setDoc(ref, {
      ...inquiryData,
      createdAt: new Date().toISOString(),
      status: 'New'
    }));
  };

  const updateInquiryStatus = async (id: string, status: 'New' | 'Contacted' | 'Closed') => {
    if (!id.startsWith('inquiry-')) {
      await persist(() => updateDoc(doc(db, 'inquiries', id), { status }));
    }
    setInquiries((prev) =>
      prev.map((inq) => (inq.id === id ? { ...inq, status } : inq))
    );
  };

  const deleteInquiry = async (id: string) => {
    if (!id.startsWith('inquiry-')) {
      await persist(() => deleteDoc(doc(db, 'inquiries', id)));
    }
    setInquiries((prev) => prev.filter((i) => i.id !== id));
  };

  const resetToDefaults = () => {
    setCompanyInfo(initialCompanyInfo);
    setProjects(initialProjects);
    setServices(initialServices);
    setStatistics(initialStatistics);
    setFaqs(initialFaqs);
    setBlogs(initialBlogs);
    setInquiries([]);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  };

  return (
    <DataContext.Provider
      value={{
        companyInfo,
        projects,
        services,
        statistics,
        faqs,
        blogs,
        inquiries,
        currentPage,
        currentPath,
        currentRoute,
        navigate,
        isAdminOpen,
        isAdminAuthenticated,
        activeProjectModal,
        activeServiceModal,
        activeBlogModal,
        setCurrentPage,
        setIsAdminOpen,
        setActiveProjectModal,
        setActiveServiceModal,
        setActiveBlogModal,
        loginAdmin,
        logoutAdmin,
        updateCompanyInfo,
        addProject,
        updateProject,
        deleteProject,
        updateService,
        addBlog,
        updateBlog,
        deleteBlog,
        updateStatistic,
        saveStatistics,
        addInquiry,
        updateInquiryStatus,
        deleteInquiry,
        resetToDefaults
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
