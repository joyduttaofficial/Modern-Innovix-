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
import { db, auth, testFirestoreConnection } from '../lib/firebase';
import { GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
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
  loginAdmin: () => Promise<string | null>;
  adminEmail: string | null;
  logoutAdmin: () => Promise<void>;
  updateCompanyInfo: (info: Partial<CompanyInfo>) => void;
  addProject: (project: Omit<Project, 'id'>) => Promise<void>;
  updateProject: (id: string, project: Partial<Project>) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  updateService: (id: string, service: Partial<Service>) => Promise<void>;
  addBlog: (blog: Omit<BlogPost, 'id'>) => Promise<void>;
  updateBlog: (id: string, blog: Partial<BlogPost>) => Promise<void>;
  deleteBlog: (id: string) => Promise<void>;
  updateStatistic: (id: string, stat: Partial<Statistic>) => void;
  addInquiry: (inquiry: Omit<ProjectInquiry, 'id' | 'createdAt' | 'status'>) => Promise<void>;
  updateInquiryStatus: (id: string, status: 'New' | 'Contacted' | 'Closed') => Promise<void>;
  deleteInquiry: (id: string) => Promise<void>;
  resetToDefaults: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'modern_innovix_data_v1';

// Must match isAdmin() in firestore.rules.
const ADMIN_EMAILS = ['moderninnovix@gmail.com', 'joydutta398878@gmail.com'];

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
  const [adminEmail, setAdminEmail] = useState<string | null>(null);

  // Admin access = a verified Google account on the allow-list. This only
  // controls the UI; Firestore security rules enforce the same list server-side.
  useEffect(() => {
    return onAuthStateChanged(auth, (user) => {
      const email = user?.email?.toLowerCase() || null;
      const ok = !!user && !!user.emailVerified && !!email && ADMIN_EMAILS.includes(email);
      setAdminEmail(user ? email : null);
      setIsAdminAuthenticated(ok);
      if (!ok) setInquiries([]);
    });
  }, []);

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
            const remoteInfo = docSnap.data() as Partial<CompanyInfo>;
            setCompanyInfo((prev) => ({
              ...prev,
              ...remoteInfo
            }));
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
                awardText: data.awardText || ''
              };
            });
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
                published: data.published !== undefined ? Boolean(data.published) : true
              };
            });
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
          if (remoteInquiries.length > 0) {
            setInquiries(remoteInquiries);
          }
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

  // Admin Auth (Google sign-in; no password in client code)
  const loginAdmin = async (): Promise<string | null> => {
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const result = await signInWithPopup(auth, provider);
      const email = result.user.email?.toLowerCase() || '';
      if (!result.user.emailVerified || !ADMIN_EMAILS.includes(email)) {
        await signOut(auth);
        return `${email || 'This account'} is not authorised to manage this website.`;
      }
      return null;
    } catch (err) {
      const code = (err as { code?: string }).code || '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') return 'Sign-in was cancelled.';
      if (code === 'auth/unauthorized-domain') return 'This domain is not authorised for sign-in. Add it in Firebase Console → Authentication → Settings → Authorized domains.';
      if (code === 'auth/operation-not-allowed') return 'Google sign-in is not enabled. Enable it in Firebase Console → Authentication → Sign-in method.';
      return 'Sign-in failed. Please try again.';
    }
  };

  const logoutAdmin = async () => {
    await signOut(auth);
  };

  // Company Info Update (Live Firestore Sync)
  const updateCompanyInfo = async (info: Partial<CompanyInfo>) => {
    setCompanyInfo((prev) => ({ ...prev, ...info }));
    try {
      await setDoc(doc(db, 'site_settings', 'general'), info, { merge: true });
    } catch (err) {
      console.warn('Firestore updateCompanyInfo note:', err);
    }
  };

  // Services CRUD
  const updateService = async (id: string, serviceData: Partial<Service>) => {
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...serviceData } : s))
    );
    try {
      await setDoc(doc(db, 'services', id), serviceData, { merge: true });
    } catch (err) {
      console.warn('Firestore service update note:', err);
    }
  };

  // Projects CRUD
  const addProject = async (project: Omit<Project, 'id'>) => {
    const tempId = `project-${Date.now()}`;
    const newProj: Project = {
      ...project,
      id: tempId
    };
    setProjects((prev) => [newProj, ...prev]);

    try {
      const docRef = await addDoc(collection(db, 'projects'), {
        ...project,
        createdAt: new Date().toISOString()
      });
      setProjects((prev) =>
        prev.map((p) => (p.id === tempId ? { ...p, id: docRef.id } : p))
      );
    } catch (err) {
      console.warn('Firestore project save note:', err);
    }
  };

  const updateProject = async (id: string, project: Partial<Project>) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...project } : p))
    );
    try {
      await setDoc(doc(db, 'projects', id), project, { merge: true });
    } catch (err) {
      console.warn('Firestore project update note:', err);
    }
  };

  const deleteProject = async (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    try {
      await deleteDoc(doc(db, 'projects', id));
    } catch (err) {
      console.warn('Firestore project delete note:', err);
    }
  };

  // Blogs CRUD
  const addBlog = async (blog: Omit<BlogPost, 'id'>) => {
    const tempId = `blog-${Date.now()}`;
    const newBlog: BlogPost = {
      ...blog,
      id: tempId
    };
    setBlogs((prev) => [newBlog, ...prev]);
    try {
      const docRef = await addDoc(collection(db, 'blog_posts'), {
        ...blog,
        createdAt: new Date().toISOString()
      });
      setBlogs((prev) =>
        prev.map((b) => (b.id === tempId ? { ...b, id: docRef.id } : b))
      );
    } catch (err) {
      console.warn('Firestore blog save note:', err);
    }
  };

  const updateBlog = async (id: string, blog: Partial<BlogPost>) => {
    setBlogs((prev) =>
      prev.map((b) => (b.id === id ? { ...b, ...blog } : b))
    );
    try {
      await setDoc(doc(db, 'blog_posts', id), blog, { merge: true });
    } catch (err) {
      console.warn('Firestore blog update note:', err);
    }
  };

  const deleteBlog = async (id: string) => {
    setBlogs((prev) => prev.filter((b) => b.id !== id));
    try {
      await deleteDoc(doc(db, 'blog_posts', id));
    } catch (err) {
      console.warn('Firestore blog delete note:', err);
    }
  };

  // Statistics
  const updateStatistic = (id: string, stat: Partial<Statistic>) => {
    setStatistics((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...stat } : s))
    );
  };

  // Inquiries
  const addInquiry = async (inquiryData: Omit<ProjectInquiry, 'id' | 'createdAt' | 'status'>) => {
    const timestampStr = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    const tempId = `inquiry-${Date.now()}`;
    const newInquiry: ProjectInquiry = {
      ...inquiryData,
      id: tempId,
      createdAt: timestampStr,
      status: 'New'
    };
    
    setInquiries((prev) => [newInquiry, ...prev]);

    try {
      const docRef = await addDoc(collection(db, 'inquiries'), {
        ...inquiryData,
        createdAt: new Date().toISOString(),
        status: 'New'
      });
      setInquiries((prev) =>
        prev.map((i) => (i.id === tempId ? { ...i, id: docRef.id } : i))
      );
    } catch (err) {
      console.warn('Firestore inquiry persist note:', err);
    }
  };

  const updateInquiryStatus = async (id: string, status: 'New' | 'Contacted' | 'Closed') => {
    setInquiries((prev) =>
      prev.map((inq) => (inq.id === id ? { ...inq, status } : inq))
    );
    try {
      if (!id.startsWith('inquiry-')) {
        await updateDoc(doc(db, 'inquiries', id), { status });
      }
    } catch (err) {
      console.warn('Firestore inquiry update note:', err);
    }
  };

  const deleteInquiry = async (id: string) => {
    setInquiries((prev) => prev.filter((i) => i.id !== id));
    try {
      if (!id.startsWith('inquiry-')) {
        await deleteDoc(doc(db, 'inquiries', id));
      }
    } catch (err) {
      console.warn('Firestore inquiry delete note:', err);
    }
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
        adminEmail,
        updateCompanyInfo,
        addProject,
        updateProject,
        deleteProject,
        updateService,
        addBlog,
        updateBlog,
        deleteBlog,
        updateStatistic,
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
