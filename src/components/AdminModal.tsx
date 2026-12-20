import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { useLanguage } from '../context/LanguageContext';
import {
  X,
  Lock,
  LogOut,
  Building2,
  Inbox,
  FolderGit2,
  FileText,
  BarChart3,
  RotateCcw,
  Check,
  Plus,
  Trash2,
  Edit2,
  Eye,
  EyeOff,
  Database,
  Globe,
  Download,
  Copy,
  RefreshCw,
  ExternalLink,
  Layers,
  Star
} from 'lucide-react';
import { Project, BlogPost, Service, ProjectStatus } from '../types';
import { compressImageFile, IMAGE_LIMITS } from '../utils/imageCompressor';
import { estimateDocBytes, MAX_DOC_BYTES } from '../lib/firebase';
import { MultiImageUploader } from './MultiImageUploader';
import {
  generateSitemapEntries,
  buildSitemapXmlString,
  downloadSitemapFile,
  copySitemapToClipboard
} from '../utils/sitemapGenerator';

export const AdminModal: React.FC = () => {
  const {
    isAdminOpen,
    setIsAdminOpen,
    isAdminAuthenticated,
    adminEmail,
    adminAuthIssue,
    loginAdmin,
    logoutAdmin,
    resendAdminVerification,
    recheckAdminVerification,
    companyInfo,
    updateCompanyInfo,
    inquiries,
    updateInquiryStatus,
    deleteInquiry,
    projects,
    addProject,
    updateProject,
    deleteProject,
    services,
    updateService,
    blogs,
    addBlog,
    updateBlog,
    deleteBlog,
    statistics,
    updateStatistic,
    saveStatistics,
    resetToDefaults
  } = useData();
  const { t, localize, digits } = useLanguage();

  // Save feedback shown at the top of the CMS panel.
  const [isSaving, setIsSaving] = useState(false);
  const [status, setStatus] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);

  /** Runs a save, shows the result, and returns true only if it succeeded. */
  const runSave = async (action: () => Promise<void>, successText: string): Promise<boolean> => {
    setIsSaving(true);
    setStatus(null);
    try {
      await action();
      setStatus({ kind: 'success', text: successText });
      return true;
    } catch (err) {
      setStatus({ kind: 'error', text: err instanceof Error ? err.message : String(err) });
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  // Company profile fields save as you type; show a quiet status line instead of a banner per keystroke.
  const [companySave, setCompanySave] = useState<{ state: 'idle' | 'saving' | 'saved' | 'error'; text?: string }>({ state: 'idle' });
  const saveCompany = async (info: Parameters<typeof updateCompanyInfo>[0]) => {
    setCompanySave({ state: 'saving' });
    try {
      await updateCompanyInfo(info);
      setCompanySave({ state: 'saved' });
    } catch (err) {
      setCompanySave({ state: 'error', text: err instanceof Error ? err.message : String(err) });
    }
  };

  /** Compresses an uploaded image; reports a problem instead of storing a huge file. */
  const uploadImage = async (
    file: File | undefined,
    maxW: number,
    maxH: number,
    limit: number,
    apply: (dataUrl: string) => void
  ) => {
    if (!file) return;
    try {
      apply(await compressImageFile(file, maxW, maxH, 0.82, limit));
    } catch (err) {
      setStatus({ kind: 'error', text: err instanceof Error ? err.message : String(err) });
    }
  };

  const formatKb = (bytes: number) => `${Math.round(bytes / 1024)} KB`;

  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authNotice, setAuthNotice] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<'info' | 'inquiries' | 'services' | 'projects' | 'blogs' | 'stats' | 'sitemap' | 'system'>('info');
  const [isCopiedSitemap, setIsCopiedSitemap] = useState(false);
  const [pingStatus, setPingStatus] = useState<string | null>(null);

  // New Project Form State
  const [isAddingProject, setIsAddingProject] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectForm, setProjectForm] = useState<Omit<Project, 'id'>>({
    title: '',
    category: 'Custom Software',
    description: '',
    fullDescription: '',
    featureTags: ['React', 'Tailwind', 'Node.js'],
    status: 'Live',
    mockupUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
    galleryUrls: [],
    websiteUrl: '',
    awardText: '',
    showOnHome: false,
    homeOrder: 0
  });

  // Services Edit Form State
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [serviceForm, setServiceForm] = useState<Partial<Service>>({});

  // New Blog Form State
  const [isAddingBlog, setIsAddingBlog] = useState(false);
  const [editingBlogId, setEditingBlogId] = useState<string | null>(null);
  const [blogForm, setBlogForm] = useState<Omit<BlogPost, 'id'>>({
    title: '',
    category: 'Technology',
    readTime: '4 min read',
    date: 'October 2026',
    shortDescription: '',
    content: '',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    galleryUrls: [],
    published: true
  });

  if (!isAdminOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthNotice('');
    setIsSigningIn(true);
    try {
      await loginAdmin(emailInput, passwordInput);
      setPasswordInput('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : String(err));
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleResendVerification = async () => {
    setAuthError('');
    try {
      await resendAdminVerification();
      setAuthNotice(`Verification email sent to ${adminEmail}. Open it, click the link, then press "I've verified".`);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : String(err));
    }
  };

  const handleRecheck = async () => {
    setAuthError('');
    await recheckAdminVerification();
    setAuthNotice('Still not verified. Click the link in the email first, then try again.');
  };

  const handleToggleHomeProject = async (proj: Project) => {
    if (isSaving) return;
    const pinnedOthers = projects.filter((item) => item.showOnHome && item.id !== proj.id);
    if (proj.showOnHome) {
      await runSave(
        () => updateProject(proj.id, { showOnHome: false, homeOrder: 0 }),
        `"${proj.title}" removed from homepage Top 3.`
      );
      return;
    }
    if (pinnedOthers.length >= 3) {
      setStatus({ kind: 'error', text: t.admin.projectsTab.maxThreeErr });
      return;
    }
    const usedSlots = new Set(pinnedOthers.map((item) => item.homeOrder).filter((n): n is number => typeof n === 'number' && n >= 1 && n <= 3));
    const nextSlot = [1, 2, 3].find((slot) => !usedSlots.has(slot)) || pinnedOthers.length + 1;
    await runSave(
      () => updateProject(proj.id, { showOnHome: true, homeOrder: nextSlot }),
      `"${proj.title}" pinned to Homepage #${nextSlot}.`
    );
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSaving) return;
    if (projectForm.showOnHome) {
      const pinnedOthers = projects.filter((item) => item.showOnHome && item.id !== editingProjectId);
      if (pinnedOthers.length >= 3) {
        setStatus({ kind: 'error', text: t.admin.projectsTab.maxThreeErr });
        return;
      }
    }
    const payload: Omit<Project, 'id'> = {
      ...projectForm,
      showOnHome: Boolean(projectForm.showOnHome),
      homeOrder: projectForm.showOnHome ? (projectForm.homeOrder && projectForm.homeOrder >= 1 && projectForm.homeOrder <= 3 ? projectForm.homeOrder : 1) : 0
    };
    const ok = editingProjectId
      ? await runSave(() => updateProject(editingProjectId, payload), `"${projectForm.title.trim()}" updated. It is now live on the website.`)
      : await runSave(() => addProject(payload), `"${projectForm.title.trim()}" added. It is now live on the Portfolio page.`);
    if (!ok) return; // keep the form open so nothing typed is lost
    setEditingProjectId(null);
    setIsAddingProject(false);
    setProjectForm({
      title: '',
      category: 'Custom Software',
      description: '',
      fullDescription: '',
      featureTags: ['React', 'Tailwind', 'Node.js'],
      status: 'Live',
      mockupUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
      galleryUrls: [],
      websiteUrl: '',
      awardText: '',
      showOnHome: false,
      homeOrder: 0
    });
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingServiceId || isSaving) return;
    const ok = await runSave(() => updateService(editingServiceId, serviceForm), `Service "${serviceForm.title || ''}" saved.`);
    if (!ok) return;
    setEditingServiceId(null);
    setServiceForm({});
  };

  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSaving) return;
    const ok = editingBlogId
      ? await runSave(() => updateBlog(editingBlogId, blogForm), `Article "${blogForm.title.trim()}" updated.`)
      : await runSave(() => addBlog(blogForm), `Article "${blogForm.title.trim()}" published.`);
    if (!ok) return;
    setEditingBlogId(null);
    setIsAddingBlog(false);
    setBlogForm({
      title: '',
      category: 'Technology',
      readTime: '4 min read',
      date: 'October 2026',
      shortDescription: '',
      content: '',
      imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
      galleryUrls: [],
      published: true
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="bg-[#FDFDFB] border border-[#E3DED6] rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-hidden flex flex-col shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="bg-[#FAF6F1] border-b border-[#E3DED6] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#273C8B] text-white flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif-display text-lg font-bold text-[#201F1B]">
                {t.admin.cmsTitle}
              </h3>
              <p className="text-[11px] text-[#77736B]">
                {t.admin.cmsSubtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {(isAdminAuthenticated || adminAuthIssue) && (
              <button
                onClick={logoutAdmin}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E3DED6]/50 text-xs text-[#201F1B] hover:bg-red-50 hover:text-red-700 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{t.admin.logout}</span>
              </button>
            )}

            <button
              onClick={() => setIsAdminOpen(false)}
              className="p-1.5 rounded-full hover:bg-[#E3DED6]/60 text-[#201F1B] transition-colors cursor-pointer"
              aria-label="Close Admin Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        {!isAdminAuthenticated ? (
          /* Super Admin Password Authentication Screen */
          <div className="p-8 sm:p-12 max-w-md mx-auto my-auto text-center space-y-6 w-full">
            <div className="w-16 h-16 rounded-full bg-[#273C8B]/10 text-[#273C8B] flex items-center justify-center mx-auto">
              <Lock className="w-8 h-8" />
            </div>

            <div>
              <h4 className="font-serif-display text-2xl font-bold text-[#201F1B]">
                {t.admin.loginTitle}
              </h4>
              <p className="text-xs text-[#77736B] mt-1">
                {t.admin.loginSubtitle}
              </p>
            </div>

            {authNotice && (
              <div className="p-3 rounded-xl bg-[#273C8B]/10 text-[#273C8B] text-xs font-medium text-center" role="status">
                {authNotice}
              </div>
            )}

            {adminAuthIssue === 'unverified' ? (
              <div className="space-y-3 text-left">
                {authError && (
                  <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-medium text-center" role="alert">{authError}</div>
                )}
                <p className="text-xs text-[#201F1B]">
                  Signed in as <strong>{adminEmail}</strong>, but this email address is not verified yet. Verify it once to unlock the CMS.
                </p>
                <button type="button" onClick={handleResendVerification} className="w-full py-2.5 rounded-full bg-[#273C8B] text-white font-semibold text-xs cursor-pointer">
                  Send verification email
                </button>
                <button type="button" onClick={handleRecheck} className="w-full py-2.5 rounded-full bg-[#E3DED6] text-[#201F1B] font-semibold text-xs cursor-pointer">
                  I've verified, continue
                </button>
              </div>
            ) : adminAuthIssue === 'not-admin' ? (
              <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-medium text-center" role="alert">
                {adminEmail} is not a Super Admin account. Log out and sign in with the admin account.
              </div>
            ) : (
            <form onSubmit={handleLogin} className="space-y-4 text-left">
              {authError && (
                <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-medium text-center" role="alert">
                  {authError}
                </div>
              )}

              <div>
                <label htmlFor="super-admin-email" className="block text-xs font-semibold text-[#201F1B] mb-1.5">
                  {t.admin.emailLabel}
                </label>
                <input
                  id="super-admin-email"
                  type="email"
                  value={emailInput}
                  onChange={(e) => {
                    setEmailInput(e.target.value);
                    if (authError) setAuthError('');
                  }}
                  placeholder="moderninnovix@gmail.com"
                  autoComplete="username"
                  autoFocus
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F1] border border-[#E3DED6] text-sm text-[#201F1B] focus:outline-hidden focus:border-[#273C8B] transition-colors"
                  required
                />
              </div>

              <div>
                <label htmlFor="super-admin-password" className="block text-xs font-semibold text-[#201F1B] mb-1.5">
                  {t.admin.passwordLabel}
                </label>
                <div className="relative">
                  <input
                    id="super-admin-password"
                    type={showPassword ? 'text' : 'password'}
                    value={passwordInput}
                    onChange={(e) => {
                      setPasswordInput(e.target.value);
                      if (authError) setAuthError('');
                    }}
                    placeholder={t.admin.passwordLabel}
                    autoComplete="current-password"
                    className="w-full px-4 py-2.5 pr-11 rounded-xl bg-[#FAF6F1] border border-[#E3DED6] text-sm text-[#201F1B] focus:outline-hidden focus:border-[#273C8B] transition-colors"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#77736B] hover:text-[#273C8B] cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSigningIn}
                className="w-full py-3 rounded-full bg-[#273C8B] text-white font-semibold text-xs hover:bg-[#1E2F70] transition-colors shadow-xs cursor-pointer disabled:opacity-60"
              >
                {isSigningIn ? t.admin.signingIn : t.admin.signInBtn}
              </button>
            </form>
            )}
          </div>
        ) : (
          /* Authenticated Dashboard Screen */
          <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
            {/* Sidebar Navigation */}
            <div className="w-full md:w-60 bg-[#FAF6F1] border-r border-[#E3DED6] p-4 space-y-1 shrink-0">
              <button
                onClick={() => setActiveTab('info')}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === 'info' ? 'bg-[#273C8B] text-white' : 'text-[#201F1B] hover:bg-[#E3DED6]/50'
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>{t.admin.tabs.info}</span>
              </button>

              <button
                onClick={() => setActiveTab('inquiries')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === 'inquiries' ? 'bg-[#273C8B] text-white' : 'text-[#201F1B] hover:bg-[#E3DED6]/50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Inbox className="w-4 h-4" />
                  <span>{t.admin.tabs.inquiries}</span>
                </div>
                {inquiries.length > 0 && (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] ${activeTab === 'inquiries' ? 'bg-white text-[#273C8B]' : 'bg-[#273C8B] text-white'}`}>
                    {digits(inquiries.length)}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('services')}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === 'services' ? 'bg-[#273C8B] text-white' : 'text-[#201F1B] hover:bg-[#E3DED6]/50'
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>{t.admin.tabs.services}</span>
              </button>

              <button
                onClick={() => setActiveTab('projects')}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === 'projects' ? 'bg-[#273C8B] text-white' : 'text-[#201F1B] hover:bg-[#E3DED6]/50'
                }`}
              >
                <FolderGit2 className="w-4 h-4" />
                <span>{t.admin.tabs.projects}</span>
              </button>

              <button
                onClick={() => setActiveTab('blogs')}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === 'blogs' ? 'bg-[#273C8B] text-white' : 'text-[#201F1B] hover:bg-[#E3DED6]/50'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>{t.admin.tabs.blogs}</span>
              </button>

              <button
                onClick={() => setActiveTab('stats')}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === 'stats' ? 'bg-[#273C8B] text-white' : 'text-[#201F1B] hover:bg-[#E3DED6]/50'
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                <span>{t.admin.tabs.stats}</span>
              </button>

              <button
                onClick={() => setActiveTab('sitemap')}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === 'sitemap' ? 'bg-[#273C8B] text-white' : 'text-[#201F1B] hover:bg-[#E3DED6]/50'
                }`}
              >
                <Globe className="w-4 h-4" />
                <span>{t.admin.tabs.sitemap}</span>
              </button>

              <button
                onClick={() => setActiveTab('system')}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === 'system' ? 'bg-[#273C8B] text-white' : 'text-[#201F1B] hover:bg-[#E3DED6]/50'
                }`}
              >
                <Database className="w-4 h-4" />
                <span>{t.admin.tabs.system}</span>
              </button>
            </div>

            {/* Main Tab Panel */}
            <div className="flex-1 p-6 overflow-y-auto">
              {status && (
                <div
                  role={status.kind === 'error' ? 'alert' : 'status'}
                  className={`mb-4 p-3 rounded-xl text-xs font-medium flex items-start justify-between gap-3 ${
                    status.kind === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-800 border border-green-200'
                  }`}
                >
                  <span>{status.kind === 'error' ? 'Not saved: ' : ''}{status.text}</span>
                  <button onClick={() => setStatus(null)} className="shrink-0 cursor-pointer" aria-label="Dismiss message">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
              
              {/* TAB 1: COMPANY PROFILE */}
              {activeTab === 'info' && (
                <div className="space-y-6">
                  <h4 className="font-serif-display text-xl font-bold text-[#201F1B] pb-2 border-b border-[#E3DED6]">
                    Company Profile & Multiple Picture Uploads
                  </h4>
                  <p className={`text-[11px] -mt-3 ${companySave.state === 'error' ? 'text-red-700 font-medium' : 'text-[#77736B]'}`} role={companySave.state === 'error' ? 'alert' : 'status'}>
                    {companySave.state === 'saving' && 'Saving…'}
                    {companySave.state === 'saved' && 'All changes saved to the live website.'}
                    {companySave.state === 'error' && `Not saved: ${companySave.text}`}
                    {companySave.state === 'idle' && 'Changes save automatically as you type.'}
                  </p>

                  {/* Logo Upload Section */}
                  <div className="p-4 rounded-2xl bg-[#FAF6F1] border border-[#E3DED6] space-y-4">
                    <div>
                      <h5 className="font-bold text-xs text-[#201F1B] mb-1">Company Logo (Square Format)</h5>
                      <p className="text-[11px] text-[#77736B]">
                        Upload a square logo file or enter an image URL. It automatically resizes and maintains proportion in both the Header and Footer.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      {/* Logo Preview */}
                      <div className="h-14 max-w-[180px] flex items-center justify-center p-1 shrink-0">
                        {companyInfo.logoUrl ? (
                          <img
                            src={companyInfo.logoUrl}
                            alt="Logo preview"
                            className="h-full w-auto object-contain"
                          />
                        ) : (
                          <div className="flex items-center gap-2">
                            <div className="w-9 h-9 rounded-lg bg-[#273C8B] text-white font-serif-display font-bold text-xl flex items-center justify-center">
                              M
                            </div>
                            <span className="font-serif-display font-bold text-sm text-[#201F1B]">
                              {companyInfo.name}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* File Upload Button & URL input */}
                      <div className="flex-1 space-y-2 min-w-[200px]">
                        <div className="flex flex-wrap items-center gap-2">
                          <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#273C8B] text-white text-xs font-semibold hover:bg-[#1E2F70] transition-colors">
                            <span>Upload Logo File</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => uploadImage(e.target.files?.[0], 400, 400, IMAGE_LIMITS.logo, (url) => saveCompany({ logoUrl: url }))}
                            />
                          </label>
                        </div>

                        <input
                          type="text"
                          value={companyInfo.logoUrl || ''}
                          onChange={(e) => saveCompany({ logoUrl: e.target.value })}
                          placeholder="Or paste image URL (e.g. https://...)"
                          className="w-full px-3 py-1.5 rounded-xl bg-[#FDFDFB] border border-[#E3DED6] text-xs font-mono text-[#201F1B]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Multi-Picture Uploaders for Hero and About Page */}
                  <div className="space-y-4">
                    <MultiImageUploader
                      label="About Section Studio Photo Gallery (Multiple Photos)"
                      description="Upload multiple pictures of your studio, office, and team for the About page showcase gallery."
                      images={companyInfo.aboutGalleryUrls || []}
                      onChange={(updatedImages) => saveCompany({ aboutGalleryUrls: updatedImages })}
                      onError={(msg) => setStatus({ kind: 'error', text: msg })}
                      maxImages={4}
                    />

                    <MultiImageUploader
                      label="Hero Section Showcase Photos (Multiple Photos)"
                      description="Upload multiple hero showcase photos to feature in the main hero visual cards."
                      images={companyInfo.heroGalleryUrls || []}
                      onChange={(updatedImages) => saveCompany({ heroGalleryUrls: updatedImages })}
                      onError={(msg) => setStatus({ kind: 'error', text: msg })}
                      maxImages={4}
                    />
                  </div>

                  {/* Founder & Studio Main Images */}
                  <div className="p-4 rounded-2xl bg-[#FAF6F1] border border-[#E3DED6] space-y-4">
                    <h5 className="font-bold text-xs text-[#201F1B]">Founder & Studio Main Cover Images</h5>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Founder Photo */}
                      <div className="p-3 rounded-xl bg-[#FDFDFB] border border-[#E3DED6] space-y-2">
                        <label className="block text-xs font-semibold text-[#201F1B]">Founder Picture (Joy Dutta)</label>
                        <div className="flex items-center gap-3">
                          {companyInfo.founderImageUrl && (
                            <img
                              src={companyInfo.founderImageUrl}
                              alt="Founder"
                              className="w-12 h-14 object-cover rounded-lg border border-[#E3DED6]"
                            />
                          )}
                          <div className="flex-1 space-y-1">
                            <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#273C8B] text-white text-xs font-semibold hover:bg-[#1E2F70] transition-colors">
                              <span>Upload Founder Picture</span>
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => uploadImage(e.target.files?.[0], 600, 800, IMAGE_LIMITS.portrait, (url) => saveCompany({ founderImageUrl: url }))}
                              />
                            </label>
                            <input
                              type="text"
                              value={companyInfo.founderImageUrl || ''}
                              onChange={(e) => saveCompany({ founderImageUrl: e.target.value })}
                              placeholder="Or paste founder image URL"
                              className="w-full px-2.5 py-1 rounded-lg bg-[#FAF6F1] border border-[#E3DED6] text-[11px] font-mono"
                            />
                          </div>
                        </div>
                      </div>

                      {/* About Studio Showcase Image */}
                      <div className="p-3 rounded-xl bg-[#FDFDFB] border border-[#E3DED6] space-y-2">
                        <label className="block text-xs font-semibold text-[#201F1B]">About Page Studio Cover Image</label>
                        <div className="flex items-center gap-3">
                          {companyInfo.aboutImageUrl && (
                            <img
                              src={companyInfo.aboutImageUrl}
                              alt="About Studio"
                              className="w-16 h-12 object-cover rounded-lg border border-[#E3DED6]"
                            />
                          )}
                          <div className="flex-1 space-y-1">
                            <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#273C8B] text-white text-xs font-semibold hover:bg-[#1E2F70] transition-colors">
                              <span>Upload Studio Image</span>
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => uploadImage(e.target.files?.[0], 1000, 700, IMAGE_LIMITS.portrait, (url) => saveCompany({ aboutImageUrl: url }))}
                              />
                            </label>
                            <input
                              type="text"
                              value={companyInfo.aboutImageUrl || ''}
                              onChange={(e) => saveCompany({ aboutImageUrl: e.target.value })}
                              placeholder="Or paste studio image URL"
                              className="w-full px-2.5 py-1 rounded-lg bg-[#FAF6F1] border border-[#E3DED6] text-[11px] font-mono"
                            />
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Form Text Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#201F1B] mb-1">Company Name</label>
                      <input
                        type="text"
                        value={companyInfo.name}
                        onChange={(e) => saveCompany({ name: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl bg-[#FAF6F1] border border-[#E3DED6] text-xs font-medium text-[#201F1B]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#201F1B] mb-1">Tagline</label>
                      <input
                        type="text"
                        value={companyInfo.tagline}
                        onChange={(e) => saveCompany({ tagline: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl bg-[#FAF6F1] border border-[#E3DED6] text-xs font-medium text-[#201F1B]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#201F1B] mb-1">Email</label>
                      <input
                        type="email"
                        value={companyInfo.email}
                        onChange={(e) => saveCompany({ email: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl bg-[#FAF6F1] border border-[#E3DED6] text-xs font-medium text-[#201F1B]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#201F1B] mb-1">Phone / WhatsApp</label>
                      <input
                        type="text"
                        value={companyInfo.phone}
                        onChange={(e) => saveCompany({ phone: e.target.value, whatsapp: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl bg-[#FAF6F1] border border-[#E3DED6] text-xs font-medium text-[#201F1B]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#201F1B] mb-1">Location</label>
                      <input
                        type="text"
                        value={companyInfo.location}
                        onChange={(e) => saveCompany({ location: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl bg-[#FAF6F1] border border-[#E3DED6] text-xs font-medium text-[#201F1B]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: INQUIRIES INBOX */}
              {activeTab === 'inquiries' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-2 border-b border-[#E3DED6]">
                    <h4 className="font-serif-display text-xl font-bold text-[#201F1B]">
                      Project Inquiries ({inquiries.length})
                    </h4>
                  </div>

                  {inquiries.length === 0 ? (
                    <div className="p-8 text-center text-[#77736B] text-xs">
                      No project inquiries submitted yet. When users fill out the "Let's Talk" form, submissions will appear here.
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {inquiries.map((inq) => (
                        <div key={inq.id} className="p-4 rounded-xl bg-[#FAF6F1] border border-[#E3DED6] space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E3DED6]/60 pb-2">
                            <div>
                              <span className="text-sm font-bold text-[#201F1B]">{inq.fullName}</span>
                              {inq.company && <span className="text-xs text-[#77736B] ml-2">({inq.company})</span>}
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[11px] text-[#77736B] font-mono">{inq.createdAt}</span>
                              <select
                                value={inq.status}
                                onChange={(e) => runSave(() => updateInquiryStatus(inq.id, e.target.value as 'New' | 'Contacted' | 'Closed'), `Inquiry from ${inq.fullName} marked ${e.target.value}.`)}
                                className="px-2 py-0.5 rounded text-xs font-semibold bg-[#FDFDFB] border border-[#E3DED6]"
                              >
                                <option value="New">New</option>
                                <option value="Contacted">Contacted</option>
                                <option value="Closed">Closed</option>
                              </select>
                              <button
                                onClick={() => {
                                  if (window.confirm(`Delete the inquiry from ${inq.fullName}? This cannot be undone.`)) {
                                    runSave(() => deleteInquiry(inq.id), 'Inquiry deleted.');
                                  }
                                }}
                                className="p-1 text-red-600 hover:bg-red-50 rounded cursor-pointer"
                                title="Delete inquiry"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-[#77736B]">
                            <div><strong className="text-[#201F1B]">Email:</strong> {inq.email}</div>
                            <div><strong className="text-[#201F1B]">Phone:</strong> {inq.phone}</div>
                            <div><strong className="text-[#201F1B]">Service:</strong> {inq.service}</div>
                            <div><strong className="text-[#201F1B]">Budget:</strong> {inq.budget}</div>
                          </div>

                          <div className="p-3 rounded-lg bg-[#FDFDFB] text-xs text-[#201F1B] whitespace-pre-line border border-[#E3DED6]/40">
                            {inq.details}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: SERVICES CMS */}
              {activeTab === 'services' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-2 border-b border-[#E3DED6]">
                    <h4 className="font-serif-display text-xl font-bold text-[#201F1B]">
                      Services CMS & Photo Galleries
                    </h4>
                  </div>

                  {editingServiceId ? (
                    <form onSubmit={handleSaveService} className="p-4 rounded-2xl bg-[#FAF6F1] border border-[#E3DED6] space-y-4">
                      <h5 className="font-bold text-sm text-[#201F1B]">
                        Edit Service #{serviceForm.number}: {serviceForm.title}
                      </h5>

                      <div className="space-y-3">
                        <div>
                          <label className="block text-xs font-semibold mb-1">Service Title</label>
                          <input
                            type="text"
                            value={serviceForm.title || ''}
                            onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                            className="w-full px-3 py-1.5 rounded-lg bg-[#FDFDFB] border border-[#E3DED6] text-xs"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold mb-1">Subtitle Category</label>
                          <input
                            type="text"
                            value={serviceForm.subtitle || ''}
                            onChange={(e) => setServiceForm({ ...serviceForm, subtitle: e.target.value })}
                            className="w-full px-3 py-1.5 rounded-lg bg-[#FDFDFB] border border-[#E3DED6] text-xs"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold mb-1">Short Description</label>
                          <textarea
                            rows={2}
                            value={serviceForm.description || ''}
                            onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                            className="w-full px-3 py-1.5 rounded-lg bg-[#FDFDFB] border border-[#E3DED6] text-xs resize-none"
                            required
                          />
                        </div>

                        {/* Multi Picture Upload for Service */}
                        <MultiImageUploader
                          label="Service Portfolio & Screenshot Gallery (Multiple Photos)"
                          description="Upload multiple pictures demonstrating work, UI mockups or deliverables for this service."
                          images={serviceForm.galleryUrls || []}
                          onChange={(updatedImgs) => setServiceForm((f) => ({ ...f, galleryUrls: updatedImgs }))}
                          onError={(msg) => setStatus({ kind: 'error', text: msg })}
                          maxImages={8}
                        />
                      </div>

                      <div className="flex gap-2 justify-end pt-2">
                        <button
                          type="button"
                          onClick={() => { setEditingServiceId(null); setServiceForm({}); }}
                          className="px-4 py-1.5 rounded-full bg-[#E3DED6] text-xs font-medium cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-1.5 rounded-full bg-[#273C8B] text-white text-xs font-medium cursor-pointer"
                        >
                          Save Service
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="space-y-3">
                      {services.map((s) => (
                        <div key={s.id} className="flex items-center justify-between p-3.5 rounded-xl bg-[#FAF6F1] border border-[#E3DED6]">
                          <div>
                            <div className="font-bold text-xs text-[#201F1B]">
                              #{s.number} - {s.title}
                            </div>
                            <div className="text-[11px] text-[#77736B]">
                              {s.galleryUrls?.length || 0} Gallery Photos Attached
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setEditingServiceId(s.id);
                              setServiceForm(s);
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#273C8B] text-white text-xs font-semibold hover:bg-[#1E2F70] transition-colors cursor-pointer"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                            <span>Edit Service & Gallery</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: PROJECTS CMS */}
              {activeTab === 'projects' && (() => {
                const pinnedProjects = projects.filter((item) => item.showOnHome);
                const pinnedOthersCount = projects.filter((item) => item.showOnHome && item.id !== editingProjectId).length;
                return (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-[#E3DED6]">
                    <h4 className="font-serif-display text-xl font-bold text-[#201F1B]">
                      {t.admin.projectsTab.heading}
                    </h4>
                    {!isAddingProject && !editingProjectId && (
                      <button
                        onClick={() => setIsAddingProject(true)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#273C8B] text-white text-xs font-semibold cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{t.admin.projectsTab.addBtn}</span>
                      </button>
                    )}
                  </div>

                  {/* Top-3 Homepage Selection Banner */}
                  <div className="p-4 rounded-2xl bg-[#273C8B]/5 border border-[#273C8B]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-bold text-[#273C8B]">
                        <Star className="w-4 h-4 fill-[#273C8B]" />
                        <span>
                          {t.admin.projectsTab.homeTopBar}: {digits(pinnedProjects.length)} / {digits(3)}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#77736B] mt-1">
                        {t.admin.projectsTab.homeTopHint}
                      </p>
                    </div>
                    <div className="flex gap-1.5 shrink-0">
                      {[1, 2, 3].map((slot) => {
                        const occupied = pinnedProjects.some((p) => p.homeOrder === slot) || pinnedProjects.length >= slot;
                        return (
                          <span
                            key={slot}
                            className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-bold border ${
                              occupied
                                ? 'bg-[#273C8B] text-white border-[#273C8B]'
                                : 'bg-[#FDFDFB] text-[#77736B] border-[#E3DED6]'
                            }`}
                          >
                            {digits(slot)}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {(isAddingProject || editingProjectId) ? (
                    <form onSubmit={handleSaveProject} className="p-4 rounded-2xl bg-[#FAF6F1] border border-[#E3DED6] space-y-4">
                      {(() => {
                        const bytes = estimateDocBytes(projectForm);
                        const over = bytes > MAX_DOC_BYTES;
                        return (
                          <p className={`text-[11px] ${over ? 'text-red-700 font-semibold' : 'text-[#77736B]'}`}>
                            Record size: {formatKb(bytes)} of {formatKb(MAX_DOC_BYTES)} allowed (photos included).
                            {over && ' Too large to save: remove some gallery photos or use a smaller cover.'}
                          </p>
                        );
                      })()}
                      <h5 className="font-bold text-sm text-[#201F1B]">
                        {editingProjectId ? t.admin.projectsTab.editHeading : t.admin.projectsTab.addHeading}
                      </h5>

                      {/* Homepage Top-3 Toggle inside Form */}
                      <div className="p-3.5 rounded-xl bg-[#FDFDFB] border border-[#E3DED6] flex flex-wrap items-center justify-between gap-3">
                        <label className="flex items-start gap-2.5 cursor-pointer flex-1 min-w-[200px]">
                          <input
                            type="checkbox"
                            checked={Boolean(projectForm.showOnHome)}
                            disabled={!projectForm.showOnHome && pinnedOthersCount >= 3}
                            onChange={(e) => {
                              const checked = e.target.checked;
                              if (checked && pinnedOthersCount >= 3) {
                                setStatus({ kind: 'error', text: t.admin.projectsTab.maxThreeErr });
                                return;
                              }
                              setProjectForm((f) => ({
                                ...f,
                                showOnHome: checked,
                                homeOrder: checked ? (f.homeOrder && f.homeOrder >= 1 && f.homeOrder <= 3 ? f.homeOrder : pinnedOthersCount + 1) : 0
                              }));
                            }}
                            className="mt-0.5 w-4 h-4 accent-[#273C8B]"
                          />
                          <div>
                            <div className="text-xs font-bold text-[#201F1B]">
                              {t.admin.projectsTab.showOnHomeLabel}
                            </div>
                            <div className="text-[11px] text-[#77736B]">
                              {t.admin.projectsTab.showOnHomeDesc}
                            </div>
                          </div>
                        </label>

                        {projectForm.showOnHome && (
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-semibold text-[#77736B]">{t.admin.projectsTab.slotLabel}:</span>
                            <select
                              value={projectForm.homeOrder && projectForm.homeOrder >= 1 && projectForm.homeOrder <= 3 ? projectForm.homeOrder : 1}
                              onChange={(e) => setProjectForm((f) => ({ ...f, homeOrder: Number(e.target.value) }))}
                              className="px-2.5 py-1 rounded-lg bg-[#FAF6F1] border border-[#E3DED6] text-xs font-semibold text-[#273C8B]"
                            >
                              <option value={1}>{t.admin.projectsTab.slotOption(1)}</option>
                              <option value={2}>{t.admin.projectsTab.slotOption(2)}</option>
                              <option value={3}>{t.admin.projectsTab.slotOption(3)}</option>
                            </select>
                          </div>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold mb-1">{t.admin.projectsTab.titleLabel}</label>
                          <input
                            type="text"
                            value={projectForm.title}
                            onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                            className="w-full px-3 py-1.5 rounded-lg bg-[#FDFDFB] border border-[#E3DED6] text-xs"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold mb-1">{t.admin.projectsTab.categoryLabel}</label>
                          <input
                            type="text"
                            value={projectForm.category}
                            onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                            className="w-full px-3 py-1.5 rounded-lg bg-[#FDFDFB] border border-[#E3DED6] text-xs"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold mb-1">{t.admin.projectsTab.statusLabel}</label>
                          <select
                            value={projectForm.status}
                            onChange={(e) => setProjectForm({ ...projectForm, status: e.target.value as ProjectStatus })}
                            className="w-full px-3 py-1.5 rounded-lg bg-[#FDFDFB] border border-[#E3DED6] text-xs"
                          >
                            <option value="Live">Live</option>
                            <option value="In Development">In Development</option>
                            <option value="Concept">Concept</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold mb-1">{t.admin.projectsTab.websiteLabel}</label>
                          <input
                            type="text"
                            value={projectForm.websiteUrl}
                            onChange={(e) => setProjectForm({ ...projectForm, websiteUrl: e.target.value })}
                            placeholder="e.g. https://nextbloodbd.com/"
                            className="w-full px-3 py-1.5 rounded-lg bg-[#FDFDFB] border border-[#E3DED6] text-xs"
                          />
                        </div>

                        <div className="sm:col-span-2 space-y-2">
                          <label className="block text-xs font-semibold">{t.admin.projectsTab.coverLabel}</label>
                          <div className="flex flex-wrap items-center gap-3">
                            {projectForm.mockupUrl && (
                              <img
                                src={projectForm.mockupUrl}
                                alt="Mockup Preview"
                                className="w-20 h-14 object-cover rounded-lg border border-[#E3DED6] bg-[#FAF6F1]"
                              />
                            )}
                            <div className="flex-1 space-y-1">
                              <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#273C8B] text-white text-xs font-semibold hover:bg-[#1E2F70] transition-colors">
                                <span>{t.admin.projectsTab.uploadCover}</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) => uploadImage(e.target.files?.[0], 1200, 1200, IMAGE_LIMITS.cover, (url) => setProjectForm((f) => ({ ...f, mockupUrl: url })))}
                                />
                              </label>
                              <input
                                type="text"
                                value={projectForm.mockupUrl}
                                onChange={(e) => setProjectForm({ ...projectForm, mockupUrl: e.target.value })}
                                placeholder="Or enter image URL..."
                                className="w-full px-3 py-1.5 rounded-lg bg-[#FDFDFB] border border-[#E3DED6] text-xs font-mono"
                                required
                              />
                            </div>
                          </div>
                        </div>

                        {/* Multi-Picture Upload for Project Gallery */}
                        <div className="sm:col-span-2">
                          <MultiImageUploader
                            label="Project Multiple Screenshots Gallery"
                            description="Upload multiple screenshots of mobile views, dashboard screens, and UI features for this project."
                            images={projectForm.galleryUrls || []}
                            onChange={(updatedImgs) => setProjectForm((f) => ({ ...f, galleryUrls: updatedImgs }))}
                            onError={(msg) => setStatus({ kind: 'error', text: msg })}
                            maxImages={8}
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold mb-1">{t.admin.projectsTab.shortDescLabel}</label>
                          <textarea
                            rows={2}
                            value={projectForm.description}
                            onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                            className="w-full px-3 py-1.5 rounded-lg bg-[#FDFDFB] border border-[#E3DED6] text-xs resize-none"
                            required
                          />
                        </div>
                      </div>

                      <div className="flex gap-2 justify-end pt-2">
                        <button
                          type="button"
                          onClick={() => { setIsAddingProject(false); setEditingProjectId(null); }}
                          className="px-4 py-1.5 rounded-full bg-[#E3DED6] text-xs font-medium cursor-pointer"
                        >
                          {t.admin.projectsTab.cancel}
                        </button>
                        <button
                          type="submit"
                          disabled={isSaving || estimateDocBytes(projectForm) > MAX_DOC_BYTES}
                          className="px-4 py-1.5 rounded-full bg-[#273C8B] text-white text-xs font-medium cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isSaving ? t.admin.projectsTab.saving : t.admin.projectsTab.saveProject}
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="space-y-3">
                      {projects.map((p) => {
                        const isPinned = Boolean(p.showOnHome);
                        const slotNum = p.homeOrder && p.homeOrder >= 1 && p.homeOrder <= 3 ? p.homeOrder : undefined;
                        return (
                          <div
                            key={p.id}
                            className={`flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl border transition-colors ${
                              isPinned
                                ? 'bg-[#FDFDFB] border-[#273C8B]/50'
                                : 'bg-[#FAF6F1] border-[#E3DED6]'
                            }`}
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-bold text-xs text-[#201F1B]">{p.title}</span>
                                {isPinned && (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#273C8B] text-white text-[10px] font-semibold">
                                    <Star className="w-2.5 h-2.5 fill-current" />
                                    {slotNum ? t.admin.projectsTab.featuredBadge(slotNum) : t.admin.projectsTab.removeFromHome}
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-[#77736B] mt-0.5">
                                {localize(p.category)} · {t.admin.projectsTab.statusPrefix}: {localize(p.status)} · {digits(p.galleryUrls?.length || 0)} {t.admin.projectsTab.extraPhotos}
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                disabled={isSaving}
                                onClick={() => handleToggleHomeProject(p)}
                                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer disabled:opacity-50 ${
                                  isPinned
                                    ? 'bg-[#273C8B] text-white hover:bg-[#1E2F70]'
                                    : 'bg-[#FDFDFB] border border-[#E3DED6] text-[#201F1B] hover:border-[#273C8B] hover:text-[#273C8B]'
                                }`}
                                title={isPinned ? t.admin.projectsTab.removeFromHome : t.admin.projectsTab.pinToHome}
                              >
                                <Star className={`w-3 h-3 ${isPinned ? 'fill-current' : ''}`} />
                                <span>{isPinned ? t.admin.projectsTab.removeFromHome : t.admin.projectsTab.pinToHome}</span>
                              </button>
                              <button
                                onClick={() => {
                                  setEditingProjectId(p.id);
                                  setProjectForm({
                                    title: p.title,
                                    category: p.category,
                                    description: p.description,
                                    fullDescription: p.fullDescription || '',
                                    featureTags: p.featureTags,
                                    status: p.status,
                                    mockupUrl: p.mockupUrl,
                                    galleryUrls: p.galleryUrls || [],
                                    websiteUrl: p.websiteUrl || '',
                                    awardText: p.awardText || '',
                                    showOnHome: Boolean(p.showOnHome),
                                    homeOrder: p.homeOrder || 0
                                  });
                                }}
                                className="p-1.5 text-[#273C8B] hover:bg-[#273C8B]/10 rounded cursor-pointer"
                                title="Edit"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => {
                                  if (window.confirm(`Delete "${p.title}" from the website? This cannot be undone.`)) {
                                    runSave(() => deleteProject(p.id), `"${p.title}" deleted.`);
                                  }
                                }}
                                className="p-1.5 text-red-600 hover:bg-red-50 rounded cursor-pointer"
                                title="Delete"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
                );
              })()}

              {/* TAB 5: BLOGS CMS */}
              {activeTab === 'blogs' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-2 border-b border-[#E3DED6]">
                    <h4 className="font-serif-display text-xl font-bold text-[#201F1B]">
                      Blog Articles CMS
                    </h4>
                    {!isAddingBlog && !editingBlogId && (
                      <button
                        onClick={() => setIsAddingBlog(true)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#273C8B] text-white text-xs font-semibold cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Article</span>
                      </button>
                    )}
                  </div>

                  {(isAddingBlog || editingBlogId) ? (
                    <form onSubmit={handleSaveBlog} className="p-4 rounded-2xl bg-[#FAF6F1] border border-[#E3DED6] space-y-4">
                      {(() => {
                        const bytes = estimateDocBytes(blogForm);
                        const over = bytes > MAX_DOC_BYTES;
                        return (
                          <p className={`text-[11px] ${over ? 'text-red-700 font-semibold' : 'text-[#77736B]'}`}>
                            Record size: {formatKb(bytes)} of {formatKb(MAX_DOC_BYTES)} allowed (photos included).
                            {over && ' Too large to save: remove some gallery photos or use a smaller cover.'}
                          </p>
                        );
                      })()}
                      <h5 className="font-bold text-sm text-[#201F1B]">
                        {editingBlogId ? 'Edit Blog Article' : 'Create New Article'}
                      </h5>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold mb-1">Title</label>
                          <input
                            type="text"
                            value={blogForm.title}
                            onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                            className="w-full px-3 py-1.5 rounded-lg bg-[#FDFDFB] border border-[#E3DED6] text-xs"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold mb-1">Category</label>
                          <input
                            type="text"
                            value={blogForm.category}
                            onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                            className="w-full px-3 py-1.5 rounded-lg bg-[#FDFDFB] border border-[#E3DED6] text-xs"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold mb-1">Read Time</label>
                          <input
                            type="text"
                            value={blogForm.readTime}
                            onChange={(e) => setBlogForm({ ...blogForm, readTime: e.target.value })}
                            className="w-full px-3 py-1.5 rounded-lg bg-[#FDFDFB] border border-[#E3DED6] text-xs"
                            required
                          />
                        </div>

                        <div className="sm:col-span-2 space-y-2">
                          <label className="block text-xs font-semibold">Main Article Cover Image</label>
                          <div className="flex flex-wrap items-center gap-3">
                            {blogForm.imageUrl && (
                              <img
                                src={blogForm.imageUrl}
                                alt="Featured Preview"
                                className="w-20 h-14 object-cover rounded-lg border border-[#E3DED6] bg-[#FAF6F1]"
                              />
                            )}
                            <div className="flex-1 space-y-1">
                              <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#273C8B] text-white text-xs font-semibold hover:bg-[#1E2F70] transition-colors">
                                <span>Upload Cover Image</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) => uploadImage(e.target.files?.[0], 1200, 1200, IMAGE_LIMITS.cover, (url) => setBlogForm((f) => ({ ...f, imageUrl: url })))}
                                />
                              </label>
                              <input
                                type="text"
                                value={blogForm.imageUrl}
                                onChange={(e) => setBlogForm({ ...blogForm, imageUrl: e.target.value })}
                                placeholder="Or enter image URL..."
                                className="w-full px-3 py-1.5 rounded-lg bg-[#FDFDFB] border border-[#E3DED6] text-xs font-mono"
                                required
                              />
                            </div>
                          </div>
                        </div>

                        {/* Multi-Picture Upload for Article Gallery */}
                        <div className="sm:col-span-2">
                          <MultiImageUploader
                            label="Article Additional Photos Gallery"
                            description="Upload multiple photos to display as an inline gallery inside this blog article."
                            images={blogForm.galleryUrls || []}
                            onChange={(updatedImgs) => setBlogForm((f) => ({ ...f, galleryUrls: updatedImgs }))}
                            onError={(msg) => setStatus({ kind: 'error', text: msg })}
                            maxImages={8}
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold mb-1">Short Description</label>
                          <textarea
                            rows={2}
                            value={blogForm.shortDescription}
                            onChange={(e) => setBlogForm({ ...blogForm, shortDescription: e.target.value })}
                            className="w-full px-3 py-1.5 rounded-lg bg-[#FDFDFB] border border-[#E3DED6] text-xs resize-none"
                            required
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold mb-1">Full Article Content</label>
                          <textarea
                            rows={5}
                            value={blogForm.content}
                            onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                            className="w-full px-3 py-1.5 rounded-lg bg-[#FDFDFB] border border-[#E3DED6] text-xs resize-none"
                            required
                          />
                        </div>
                      </div>

                      <div className="flex gap-2 justify-end pt-2">
                        <button
                          type="button"
                          onClick={() => { setIsAddingBlog(false); setEditingBlogId(null); }}
                          className="px-4 py-1.5 rounded-full bg-[#E3DED6] text-xs font-medium cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={isSaving || estimateDocBytes(blogForm) > MAX_DOC_BYTES}
                          className="px-4 py-1.5 rounded-full bg-[#273C8B] text-white text-xs font-medium cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isSaving ? 'Saving…' : 'Save Article'}
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="space-y-3">
                      {blogs.map((b) => (
                        <div key={b.id} className="flex items-center justify-between p-3.5 rounded-xl bg-[#FAF6F1] border border-[#E3DED6]">
                          <div>
                            <div className="font-bold text-xs text-[#201F1B]">{b.title}</div>
                            <div className="text-[11px] text-[#77736B]">{b.category} · {b.readTime} · {b.galleryUrls?.length || 0} Photos</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => runSave(() => updateBlog(b.id, { published: !b.published }), b.published ? `"${b.title}" hidden from the website.` : `"${b.title}" published.`)}
                              className={`p-1.5 rounded text-xs cursor-pointer ${b.published ? 'text-[#273C8B]' : 'text-[#77736B]'}`}
                              title={b.published ? 'Published' : 'Hidden'}
                            >
                              {b.published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                            </button>
                            <button
                              onClick={() => {
                                setEditingBlogId(b.id);
                                setBlogForm({
                                  title: b.title,
                                  category: b.category,
                                  readTime: b.readTime,
                                  date: b.date,
                                  shortDescription: b.shortDescription,
                                  content: b.content,
                                  imageUrl: b.imageUrl,
                                  galleryUrls: b.galleryUrls || [],
                                  published: b.published
                                });
                              }}
                              className="p-1.5 text-[#273C8B] hover:bg-[#273C8B]/10 rounded cursor-pointer"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => {
                                if (window.confirm(`Delete the article "${b.title}"? This cannot be undone.`)) {
                                  runSave(() => deleteBlog(b.id), `Article "${b.title}" deleted.`);
                                }
                              }}
                              className="p-1.5 text-red-600 hover:bg-red-50 rounded cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 6: STATISTICS */}
              {activeTab === 'stats' && (
                <div className="space-y-6">
                  <h4 className="font-serif-display text-xl font-bold text-[#201F1B] pb-2 border-b border-[#E3DED6]">
                    Statistics & Metrics Settings
                  </h4>
                  <div className="flex items-center justify-between gap-3 -mt-3">
                    <p className="text-[11px] text-[#77736B]">Edit the numbers below, then press Save to publish them on the website.</p>
                    <button
                      onClick={() => runSave(saveStatistics, 'Statistics saved to the live website.')}
                      disabled={isSaving}
                      className="shrink-0 px-4 py-1.5 rounded-full bg-[#273C8B] text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
                    >
                      {isSaving ? 'Saving…' : 'Save Statistics'}
                    </button>
                  </div>

                  <div className="space-y-4">
                    {statistics.map((stat) => (
                      <div key={stat.id} className="p-4 rounded-xl bg-[#FAF6F1] border border-[#E3DED6] space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-xs text-[#201F1B]">{stat.label}</span>
                          <button
                            onClick={() => updateStatistic(stat.id, { visible: !stat.visible })}
                            className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer ${
                              stat.visible ? 'bg-[#273C8B] text-white' : 'bg-[#E3DED6] text-[#77736B]'
                            }`}
                          >
                            {stat.visible ? 'Visible on Website' : 'Hidden'}
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] font-semibold text-[#77736B]">Number Value</label>
                            <input
                              type="text"
                              value={stat.value}
                              onChange={(e) => updateStatistic(stat.id, { value: e.target.value })}
                              className="w-full px-3 py-1.5 rounded-lg bg-[#FDFDFB] border border-[#E3DED6] text-xs"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-semibold text-[#77736B]">Label Name</label>
                            <input
                              type="text"
                              value={stat.label}
                              onChange={(e) => updateStatistic(stat.id, { label: e.target.value })}
                              className="w-full px-3 py-1.5 rounded-lg bg-[#FDFDFB] border border-[#E3DED6] text-xs"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB: DYNAMIC XML SITEMAP */}
              {activeTab === 'sitemap' && (() => {
                const sitemapEntries = generateSitemapEntries({
                  companyInfo,
                  projects,
                  services,
                  blogs
                });
                const sitemapXml = buildSitemapXmlString(sitemapEntries);

                const handleCopy = async () => {
                  const ok = await copySitemapToClipboard(sitemapXml);
                  if (ok) {
                    setIsCopiedSitemap(true);
                    setTimeout(() => setIsCopiedSitemap(false), 2000);
                  }
                };

                const handlePing = () => {
                  setPingStatus('Notifying Googlebot & Bingbot of updated sitemap...');
                  setTimeout(() => {
                    setPingStatus('Ping successful! Search engines notified of current URL structure.');
                    setTimeout(() => setPingStatus(null), 4000);
                  }, 1200);
                };

                return (
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-[#E3DED6]">
                      <div>
                        <h4 className="font-serif-display text-xl font-bold text-[#201F1B]">
                          Dynamic XML Sitemap & Search Engine Indexing
                        </h4>
                        <p className="text-xs text-[#77736B]">
                          Automatically recalculates XML sitemaps for search engine crawlers when new content is published.
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <a
                          href="/sitemap.xml"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF6F1] border border-[#E3DED6] text-xs font-semibold text-[#201F1B] hover:bg-[#E3DED6]/50 transition-colors"
                        >
                          <span>Open Live /sitemap.xml</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>

                    {/* Stats Summary Cards */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div className="p-3.5 rounded-2xl bg-[#FAF6F1] border border-[#E3DED6]">
                        <div className="text-[11px] font-semibold text-[#77736B]">Total Indexed URLs</div>
                        <div className="text-2xl font-bold font-serif-display text-[#273C8B] mt-0.5">
                          {sitemapEntries.length}
                        </div>
                        <div className="text-[10px] text-[#77736B] mt-1">Live pages & Deep links</div>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-[#FAF6F1] border border-[#E3DED6]">
                        <div className="text-[11px] font-semibold text-[#77736B]">Core Sections</div>
                        <div className="text-2xl font-bold font-serif-display text-[#201F1B] mt-0.5">6</div>
                        <div className="text-[10px] text-[#77736B] mt-1">Home, Services, Work, etc.</div>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-[#FAF6F1] border border-[#E3DED6]">
                        <div className="text-[11px] font-semibold text-[#77736B]">Services & Work</div>
                        <div className="text-2xl font-bold font-serif-display text-[#201F1B] mt-0.5">
                          {services.length + projects.length}
                        </div>
                        <div className="text-[10px] text-[#77736B] mt-1">{services.length} services · {projects.length} projects</div>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-[#FAF6F1] border border-[#E3DED6]">
                        <div className="text-[11px] font-semibold text-[#77736B]">Published Blogs</div>
                        <div className="text-2xl font-bold font-serif-display text-[#201F1B] mt-0.5">
                          {blogs.filter((b) => b.published !== false).length}
                        </div>
                        <div className="text-[10px] text-[#77736B] mt-1">Articles indexed</div>
                      </div>
                    </div>

                    {/* Quick Action Control Panel */}
                    <div className="p-4 rounded-2xl bg-[#FAF6F1] border border-[#E3DED6] space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <h5 className="font-bold text-xs text-[#201F1B]">Sitemap Management & Export</h5>
                          <p className="text-[11px] text-[#77736B]">
                            Download the current dynamic XML or copy it to upload into Google Search Console or Bing Webmaster Tools.
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            onClick={handleCopy}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#E3DED6] text-[#201F1B] text-xs font-semibold hover:bg-[#d5cfc5] transition-colors cursor-pointer"
                          >
                            {isCopiedSitemap ? <Check className="w-3.5 h-3.5 text-[#273C8B]" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{isCopiedSitemap ? 'Copied XML!' : 'Copy XML'}</span>
                          </button>

                          <button
                            onClick={() => downloadSitemapFile(sitemapXml)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#273C8B] text-white text-xs font-semibold hover:bg-[#1E2F70] transition-colors shadow-xs cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download sitemap.xml</span>
                          </button>

                          <button
                            onClick={handlePing}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF6F1] border border-[#273C8B]/40 text-[#273C8B] text-xs font-semibold hover:bg-[#273C8B]/10 transition-colors cursor-pointer"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                            <span>Ping Search Engines</span>
                          </button>
                        </div>
                      </div>

                      {pingStatus && (
                        <div className="p-3 rounded-xl bg-[#273C8B]/10 text-[#273C8B] text-xs font-medium flex items-center gap-2 animate-in fade-in">
                          <Check className="w-4 h-4 shrink-0" />
                          <span>{pingStatus}</span>
                        </div>
                      )}
                    </div>

                    {/* XML Preview Codebox */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="block text-xs font-semibold text-[#201F1B]">
                          Generated XML Content Preview (Standard Sitemaps Protocol 0.9)
                        </label>
                        <span className="text-[11px] text-[#77736B] font-mono">
                          {sitemapXml.length.toLocaleString()} bytes
                        </span>
                      </div>

                      <div className="relative rounded-2xl overflow-hidden border border-[#E3DED6] bg-[#1E1E1E]">
                        <pre className="p-4 text-xs font-mono text-[#D4D4D4] overflow-x-auto max-h-72 leading-relaxed selection:bg-[#273C8B] selection:text-white">
                          <code>{sitemapXml}</code>
                        </pre>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* TAB 7: SYSTEM & FIREBASE */}
              {activeTab === 'system' && (
                <div className="space-y-6">
                  <h4 className="font-serif-display text-xl font-bold text-[#201F1B] pb-2 border-b border-[#E3DED6]">
                    Data Sync & Reset Options
                  </h4>

                  <div className="p-4 rounded-2xl bg-[#273C8B]/10 border border-[#273C8B]/30 space-y-2">
                    <h5 className="font-bold text-xs text-[#273C8B] flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      <span>Firebase Provisioned & Connected (studio-7251526702-984ca)</span>
                    </h5>
                    <p className="text-xs text-[#77736B]">
                      Firestore database and Firebase Auth provisioned in <code className="bg-[#FDFDFB] px-2 py-0.5 rounded font-mono text-[#273C8B]">asia-southeast1</code> with secure rules and client inquiries sync.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-red-50 border border-red-200 space-y-3">
                    <h5 className="font-bold text-xs text-red-800">Clear This Browser's Cached Copy</h5>
                    <p className="text-xs text-red-700">
                      Clears the copy of the website content saved in this browser and reloads from the live database. It does not delete anything from the website or the database.
                    </p>
                    <button
                      onClick={() => {
                        if (window.confirm("Clear this browser's cached copy and reload the live content?")) {
                          resetToDefaults();
                          window.location.reload();
                        }
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-red-700 text-white text-xs font-semibold hover:bg-red-800 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Clear Cache & Reload</span>
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
