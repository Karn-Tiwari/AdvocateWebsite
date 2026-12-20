import React, { useState } from 'react';
import {
  CheckCircle2,
  Download,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  HelpCircle,
  Image as ImageIcon,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Settings,
  Trash2,
  Users,
} from 'lucide-react';
import { DEFAULT_PHOTOS, INITIAL_CONTACT_INFO } from '../data/advocateData';
import { useApp } from '../context/AppContext';
import { AppointmentRequest, BlogArticle, FaqItem } from '../types/legal';

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

type AdminTab = 'articles' | 'appointments' | 'faqs' | 'settings';

export const AdminPage: React.FC = () => {
  const {
    lang,
    articles,
    setArticles,
    faqs,
    setFaqs,
    appointments,
    updateAppointmentStatus,
    contactInfo,
    setContactInfo,
    photos,
    setPhotos,
  } = useApp();

  const envHash = (import.meta.env.VITE_ADMIN_PASSCODE_HASH as string | undefined)?.trim() || '';
  const [storedHash, setStoredHash] = useState<string>(() => {
    if (envHash) return envHash;
    try {
      return localStorage.getItem('bt_admin_hash_v1') || '';
    } catch {
      return '';
    }
  });

  const [isAuthed, setIsAuthed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('bt_admin_session') === 'active';
    } catch {
      return false;
    }
  });

  const [passcode, setPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('articles');
  const [statusToast, setStatusToast] = useState('');

  // Blog Editor State
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);
  const [artTitleEn, setArtTitleEn] = useState('');
  const [artTitleHi, setArtTitleHi] = useState('');
  const [artCatEn, setArtCatEn] = useState('Legal Procedure');
  const [artCatHi, setArtCatHi] = useState('विधिक प्रक्रिया');
  const [artExcerptEn, setArtExcerptEn] = useState('');
  const [artExcerptHi, setArtExcerptHi] = useState('');
  const [artBodyEn, setArtBodyEn] = useState('');
  const [artBodyHi, setArtBodyHi] = useState('');
  const [artApproved, setArtApproved] = useState(false);

  // FAQ Editor State
  const [editingFaqId, setEditingFaqId] = useState<string | null>(null);
  const [faqQEn, setFaqQEn] = useState('');
  const [faqQHi, setFaqQHi] = useState('');
  const [faqAEn, setFaqAEn] = useState('');
  const [faqAHi, setFaqAHi] = useState('');
  const [faqCatEn, setFaqCatEn] = useState('Consultation');
  const [faqCatHi, setFaqCatHi] = useState('परामर्श');

  const notify = (msg: string) => {
    setStatusToast(msg);
    setTimeout(() => setStatusToast(''), 3000);
  };

  const handleSetupPasscode = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (passcode.length < 6) {
      setAuthError('Passcode must be at least 6 characters.');
      return;
    }
    if (passcode !== confirmPasscode) {
      setAuthError('Passcodes do not match.');
      return;
    }
    const hex = await sha256Hex(passcode);
    try {
      localStorage.setItem('bt_admin_hash_v1', hex);
      sessionStorage.setItem('bt_admin_session', 'active');
    } catch {
      // ignore
    }
    setStoredHash(hex);
    setIsAuthed(true);
    setPasscode('');
    setConfirmPasscode('');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const hex = await sha256Hex(passcode);
    if (hex === storedHash) {
      try {
        sessionStorage.setItem('bt_admin_session', 'active');
      } catch {
        // ignore
      }
      setIsAuthed(true);
      setPasscode('');
    } else {
      setAuthError('Invalid passcode. Please try again.');
    }
  };

  const handleLogout = () => {
    try {
      sessionStorage.removeItem('bt_admin_session');
    } catch {
      // ignore
    }
    setIsAuthed(false);
  };

  // Article Handlers
  const resetArticleForm = () => {
    setEditingArticleId(null);
    setArtTitleEn('');
    setArtTitleHi('');
    setArtCatEn('Legal Procedure');
    setArtCatHi('विधिक प्रक्रिया');
    setArtExcerptEn('');
    setArtExcerptHi('');
    setArtBodyEn('');
    setArtBodyHi('');
    setArtApproved(false);
  };

  const startEditArticle = (a: BlogArticle) => {
    setEditingArticleId(a.id);
    setArtTitleEn(a.title.en);
    setArtTitleHi(a.title.hi);
    setArtCatEn(a.category.en);
    setArtCatHi(a.category.hi);
    setArtExcerptEn(a.excerpt.en);
    setArtExcerptHi(a.excerpt.hi);
    setArtBodyEn(a.content.en.join('\n\n'));
    setArtBodyHi(a.content.hi.join('\n\n'));
    setArtApproved(a.isApprovedByAdvocate);
  };

  const handleSaveArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!artTitleEn.trim() || !artTitleHi.trim()) return;

    const slug =
      artTitleEn
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') || `article-${Date.now()}`;

    const contentEn = artBodyEn
      .split(/\n\s*\n/)
      .map((s) => s.trim())
      .filter(Boolean);
    const contentHi = artBodyHi
      .split(/\n\s*\n/)
      .map((s) => s.trim())
      .filter(Boolean);

    if (editingArticleId) {
      setArticles((prev) =>
        prev.map((a) =>
          a.id === editingArticleId
            ? {
                ...a,
                title: { en: artTitleEn.trim(), hi: artTitleHi.trim() },
                category: { en: artCatEn.trim(), hi: artCatHi.trim() },
                excerpt: { en: artExcerptEn.trim(), hi: artExcerptHi.trim() },
                content: {
                  en: contentEn.length ? contentEn : [artExcerptEn.trim()],
                  hi: contentHi.length ? contentHi : [artExcerptHi.trim()],
                },
                isApprovedByAdvocate: artApproved,
              }
            : a
        )
      );
      notify('Article updated.');
    } else {
      const newArticle: BlogArticle = {
        id: `art-${Date.now()}`,
        slug: `${slug}-${Date.now().toString().slice(-4)}`,
        title: { en: artTitleEn.trim(), hi: artTitleHi.trim() },
        category: { en: artCatEn.trim(), hi: artCatHi.trim() },
        excerpt: { en: artExcerptEn.trim(), hi: artExcerptHi.trim() },
        content: {
          en: contentEn.length ? contentEn : [artExcerptEn.trim()],
          hi: contentHi.length ? contentHi : [artExcerptHi.trim()],
        },
        publishedAt: new Date().toISOString().slice(0, 10),
        readTimeMinutes: Math.max(2, Math.ceil((artBodyEn.split(/\s+/).length || 120) / 160)),
        status: 'published',
        isApprovedByAdvocate: artApproved,
      };
      setArticles((prev) => [newArticle, ...prev]);
      notify('New article created.');
    }
    resetArticleForm();
  };

  const toggleArticleStatus = (id: string) => {
    setArticles((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, status: a.status === 'published' ? 'draft' : 'published' }
          : a
      )
    );
  };

  const deleteArticle = (id: string) => {
    setArticles((prev) => prev.filter((a) => a.id !== id));
    notify('Article deleted.');
  };

  // FAQ Handlers
  const resetFaqForm = () => {
    setEditingFaqId(null);
    setFaqQEn('');
    setFaqQHi('');
    setFaqAEn('');
    setFaqAHi('');
    setFaqCatEn('Consultation');
    setFaqCatHi('परामर्श');
  };

  const startEditFaq = (f: FaqItem) => {
    setEditingFaqId(f.id);
    setFaqQEn(f.question.en);
    setFaqQHi(f.question.hi);
    setFaqAEn(f.answer.en);
    setFaqAHi(f.answer.hi);
    setFaqCatEn(f.category.en);
    setFaqCatHi(f.category.hi);
  };

  const handleSaveFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqQEn.trim() || !faqQHi.trim()) return;
    if (editingFaqId) {
      setFaqs((prev) =>
        prev.map((f) =>
          f.id === editingFaqId
            ? {
                ...f,
                category: { en: faqCatEn.trim(), hi: faqCatHi.trim() },
                question: { en: faqQEn.trim(), hi: faqQHi.trim() },
                answer: { en: faqAEn.trim(), hi: faqAHi.trim() },
              }
            : f
        )
      );
      notify('FAQ updated.');
    } else {
      setFaqs((prev) => [
        ...prev,
        {
          id: `faq-${Date.now()}`,
          category: { en: faqCatEn.trim(), hi: faqCatHi.trim() },
          question: { en: faqQEn.trim(), hi: faqQHi.trim() },
          answer: { en: faqAEn.trim(), hi: faqAHi.trim() },
        },
      ]);
      notify('FAQ added.');
    }
    resetFaqForm();
  };

  const deleteFaq = (id: string) => {
    setFaqs((prev) => prev.filter((f) => f.id !== id));
    notify('FAQ deleted.');
  };

  const exportAppointmentsCsv = () => {
    const header = ['RefID', 'FullName', 'Mobile', 'CaseType', 'Status', 'SubmittedAt', 'Message'];
    const rows = appointments.map((a) => [
      a.id,
      `"${a.fullName.replace(/"/g, '""')}"`,
      a.mobile,
      `"${a.caseType.replace(/"/g, '""')}"`,
      a.status,
      a.submittedAt,
      `"${a.message.replace(/"/g, '""')}"`,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `appointments-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handlePhotoUpload = (
    field: 'portraitUrl' | 'libraryUrl',
    file: File | undefined
  ) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotos((prev) => ({ ...prev, [field]: reader.result as string }));
        notify('Photo preview updated in browser.');
      }
    };
    reader.readAsDataURL(file);
  };

  if (!isAuthed) {
    return (
      <div className="bg-[#F8F6F0] min-h-[78vh] flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-white border border-[#E6E1D6] rounded-sm p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-[#111111] rounded-sm flex items-center justify-center">
              <Lock className="w-5 h-5 text-[#C6A04A]" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#C6A04A] font-semibold">
                {lang === 'hi' ? 'प्रबंधक लॉगिन' : 'CHAMBER ADMIN'}
              </p>
              <h1 className="font-serif-legal text-2xl font-semibold text-[#111111]">
                {storedHash
                  ? lang === 'hi'
                    ? 'एडमिन डैशबोर्ड लॉगिन'
                    : 'Admin Console Sign In'
                  : lang === 'hi'
                  ? 'एडमिन पासकोड सेट करें'
                  : 'Initial Admin Setup'}
              </h1>
            </div>
          </div>

          {!storedHash ? (
            <form onSubmit={handleSetupPasscode} className="space-y-4">
              <p className="text-xs text-[#5A5852] leading-relaxed">
                No hardcoded credentials are stored in frontend code. Set your local Admin Passcode (or configure <code className="bg-[#F8F6F0] px-1">VITE_ADMIN_PASSCODE_HASH</code> in Vercel environment variables).
              </p>
              <div>
                <label className="block text-xs font-semibold text-[#404040] mb-1">
                  Create Passcode (min 6 chars)
                </label>
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F8F6F0] border border-[#DFD8C8] rounded-sm text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#404040] mb-1">
                  Confirm Passcode
                </label>
                <input
                  type="password"
                  value={confirmPasscode}
                  onChange={(e) => setConfirmPasscode(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F8F6F0] border border-[#DFD8C8] rounded-sm text-sm"
                  required
                />
              </div>
              {authError && <p className="text-xs text-red-700">{authError}</p>}
              <button
                type="submit"
                className="w-full py-3 bg-[#111111] text-[#C6A04A] text-sm font-semibold rounded-sm cursor-pointer"
              >
                Set Passcode &amp; Enter Dashboard
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#404040] mb-1">
                  {lang === 'hi' ? 'एडमिन पासकोड' : 'Admin Passcode'}
                </label>
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter passcode"
                  className="w-full px-3.5 py-2.5 bg-[#F8F6F0] border border-[#DFD8C8] rounded-sm text-sm"
                  required
                />
              </div>
              {authError && <p className="text-xs text-red-700">{authError}</p>}
              <button
                type="submit"
                className="w-full py-3 bg-[#111111] hover:bg-[#252525] text-[#C6A04A] text-sm font-semibold rounded-sm cursor-pointer"
              >
                {lang === 'hi' ? 'लॉगिन करें' : 'Unlock Dashboard'}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F6F0] min-h-screen pb-16">
      {/* Top Bar */}
      <section className="bg-[#111111] text-white py-8 border-b border-[#C6A04A]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A04A]">
              ADVOCATE CMS &amp; REQUESTS
            </p>
            <h1 className="font-serif-legal text-3xl font-semibold mt-1">
              Admin Dashboard — {contactInfo.name.en}
            </h1>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-4 py-2 border border-white/20 hover:border-[#C6A04A] text-xs font-semibold rounded-sm cursor-pointer self-start"
          >
            <LogOut className="w-3.5 h-3.5 text-[#C6A04A]" />
            <span>Sign Out</span>
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {statusToast && (
          <div className="bg-[#111111] text-[#C6A04A] px-4 py-3 rounded-sm text-sm flex items-center gap-2 border border-[#C6A04A]/40">
            <CheckCircle2 className="w-4 h-4" />
            <span>{statusToast}</span>
          </div>
        )}

        {/* Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-[#E6E1D6] p-4 rounded-sm">
            <p className="text-xs text-[#6B675E] uppercase tracking-wider">Articles</p>
            <p className="font-serif-legal text-3xl font-semibold text-[#111111] mt-1">
              {articles.length}
            </p>
          </div>
          <div className="bg-white border border-[#E6E1D6] p-4 rounded-sm">
            <p className="text-xs text-[#6B675E] uppercase tracking-wider">Published</p>
            <p className="font-serif-legal text-3xl font-semibold text-[#111111] mt-1">
              {articles.filter((a) => a.status === 'published').length}
            </p>
          </div>
          <div className="bg-white border border-[#E6E1D6] p-4 rounded-sm">
            <p className="text-xs text-[#6B675E] uppercase tracking-wider">Requests</p>
            <p className="font-serif-legal text-3xl font-semibold text-[#111111] mt-1">
              {appointments.length}
            </p>
          </div>
          <div className="bg-white border border-[#E6E1D6] p-4 rounded-sm">
            <p className="text-xs text-[#6B675E] uppercase tracking-wider">FAQs</p>
            <p className="font-serif-legal text-3xl font-semibold text-[#111111] mt-1">
              {faqs.length}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#DFD8C8] pb-3">
          {[
            { id: 'articles', label: 'Legal Blog Articles', icon: FileText },
            { id: 'appointments', label: 'Appointment Requests', icon: Users },
            { id: 'faqs', label: 'FAQ Manager', icon: HelpCircle },
            { id: 'settings', label: 'Chamber & Photos', icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as AdminTab)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-sm transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111111] text-[#C6A04A]'
                    : 'bg-white text-[#5A5852] border border-[#E6E1D6] hover:border-[#C6A04A]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: ARTICLES */}
        {activeTab === 'articles' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleSaveArticle}
              className="lg:col-span-6 bg-white border border-[#E6E1D6] p-6 rounded-sm space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif-legal text-2xl font-semibold text-[#111111]">
                  {editingArticleId ? 'Edit Bilingual Article' : 'Create New Article'}
                </h2>
                {editingArticleId && (
                  <button
                    type="button"
                    onClick={resetArticleForm}
                    className="text-xs text-[#6B675E] underline cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#404040] mb-1">
                    Title (English) *
                  </label>
                  <input
                    type="text"
                    value={artTitleEn}
                    onChange={(e) => setArtTitleEn(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F8F6F0] border border-[#DFD8C8] rounded-sm text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#404040] mb-1">
                    Title (Hindi) *
                  </label>
                  <input
                    type="text"
                    value={artTitleHi}
                    onChange={(e) => setArtTitleHi(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F8F6F0] border border-[#DFD8C8] rounded-sm text-sm"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#404040] mb-1">
                    Category (English)
                  </label>
                  <input
                    type="text"
                    value={artCatEn}
                    onChange={(e) => setArtCatEn(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F8F6F0] border border-[#DFD8C8] rounded-sm text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#404040] mb-1">
                    Category (Hindi)
                  </label>
                  <input
                    type="text"
                    value={artCatHi}
                    onChange={(e) => setArtCatHi(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F8F6F0] border border-[#DFD8C8] rounded-sm text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#404040] mb-1">
                    Summary (English)
                  </label>
                  <textarea
                    rows={2}
                    value={artExcerptEn}
                    onChange={(e) => setArtExcerptEn(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F8F6F0] border border-[#DFD8C8] rounded-sm text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#404040] mb-1">
                    Summary (Hindi)
                  </label>
                  <textarea
                    rows={2}
                    value={artExcerptHi}
                    onChange={(e) => setArtExcerptHi(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F8F6F0] border border-[#DFD8C8] rounded-sm text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#404040] mb-1">
                  Article Body — English (separate paragraphs with blank line)
                </label>
                <textarea
                  rows={4}
                  value={artBodyEn}
                  onChange={(e) => setArtBodyEn(e.target.value)}
                  className="w-full px-3 py-2 bg-[#F8F6F0] border border-[#DFD8C8] rounded-sm text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#404040] mb-1">
                  Article Body — Hindi (अलग अनुच्छेद के लिए खाली पंक्ति छोड़ें)
                </label>
                <textarea
                  rows={4}
                  value={artBodyHi}
                  onChange={(e) => setArtBodyHi(e.target.value)}
                  className="w-full px-3 py-2 bg-[#F8F6F0] border border-[#DFD8C8] rounded-sm text-sm"
                />
              </div>

              <label className="flex items-center gap-2 text-xs text-[#252525] cursor-pointer">
                <input
                  type="checkbox"
                  checked={artApproved}
                  onChange={(e) => setArtApproved(e.target.checked)}
                  className="accent-[#111111]"
                />
                <span>Mark as Reviewed &amp; Approved by Advocate Bheemsen Tiwari</span>
              </label>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111111] text-[#C6A04A] text-sm font-semibold rounded-sm cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{editingArticleId ? 'Update Article' : 'Save Article'}</span>
              </button>
            </form>

            <div className="lg:col-span-6 space-y-3">
              {articles.map((a) => (
                <div
                  key={a.id}
                  className="bg-white border border-[#E6E1D6] p-4 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-sm font-semibold uppercase ${
                          a.status === 'published'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}
                      >
                        {a.status}
                      </span>
                      <span className="text-[11px] text-[#7A756B]">
                        {a.publishedAt}
                      </span>
                    </div>
                    <h3 className="font-serif-legal text-lg font-semibold text-[#111111]">
                      {a.title.en}
                    </h3>
                    <p className="text-xs text-[#5A5852]">{a.title.hi}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleArticleStatus(a.id)}
                      title={a.status === 'published' ? 'Unpublish' : 'Publish'}
                      className="p-2 border border-[#DFD8C8] rounded-sm hover:border-[#C6A04A] cursor-pointer"
                    >
                      {a.status === 'published' ? (
                        <EyeOff className="w-4 h-4 text-[#5A5852]" />
                      ) : (
                        <Eye className="w-4 h-4 text-[#C6A04A]" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => startEditArticle(a)}
                      title="Edit"
                      className="p-2 border border-[#DFD8C8] rounded-sm hover:border-[#C6A04A] cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4 text-[#111111]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteArticle(a.id)}
                      title="Delete"
                      className="p-2 border border-[#DFD8C8] rounded-sm hover:border-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4 text-red-700" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: APPOINTMENTS */}
        {activeTab === 'appointments' && (
          <div className="bg-white border border-[#E6E1D6] rounded-sm p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-serif-legal text-2xl font-semibold text-[#111111]">
                  Submitted Consultation Requests
                </h2>
                <p className="text-xs text-[#6B675E]">
                  Stored locally in browser storage. Connect a backend API / database if multi-device sync is needed.
                </p>
              </div>
              {appointments.length > 0 && (
                <button
                  type="button"
                  onClick={exportAppointmentsCsv}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#111111] text-[#C6A04A] text-xs font-semibold rounded-sm cursor-pointer self-start"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
              )}
            </div>

            {appointments.length === 0 ? (
              <p className="text-sm text-[#5A5852] py-8 text-center border border-dashed border-[#DFD8C8] rounded-sm">
                No consultation requests submitted in this browser yet.
              </p>
            ) : (
              <div className="space-y-3">
                {appointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="p-4 bg-[#F8F6F0] border border-[#E6E1D6] rounded-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-sm text-[#111111]">
                          {apt.fullName}
                        </span>
                        <span className="text-xs text-[#C6A04A] font-semibold">
                          +91 {apt.mobile}
                        </span>
                        <span className="text-[11px] bg-white px-2 py-0.5 border border-[#DFD8C8] rounded-sm">
                          {apt.caseType}
                        </span>
                      </div>
                      <p className="text-sm text-[#404040]">{apt.message}</p>
                      <p className="text-[11px] text-[#7A756B]">
                        Submitted: {new Date(apt.submittedAt).toLocaleString()} • Ref: {apt.id}
                      </p>
                    </div>

                    <select
                      value={apt.status}
                      onChange={(e) =>
                        updateAppointmentStatus(
                          apt.id,
                          e.target.value as AppointmentRequest['status']
                        )
                      }
                      className="px-3 py-2 bg-white border border-[#DFD8C8] rounded-sm text-xs font-semibold text-[#111111]"
                    >
                      <option value="pending">Pending</option>
                      <option value="contacted">Contacted</option>
                      <option value="scheduled">Scheduled</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: FAQS */}
        {activeTab === 'faqs' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleSaveFaq}
              className="lg:col-span-5 bg-white border border-[#E6E1D6] p-6 rounded-sm space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif-legal text-2xl font-semibold text-[#111111]">
                  {editingFaqId ? 'Edit FAQ' : 'Add Bilingual FAQ'}
                </h2>
                {editingFaqId && (
                  <button
                    type="button"
                    onClick={resetFaqForm}
                    className="text-xs text-[#6B675E] underline cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={faqCatEn}
                  onChange={(e) => setFaqCatEn(e.target.value)}
                  placeholder="Category (EN)"
                  className="px-3 py-2 bg-[#F8F6F0] border border-[#DFD8C8] rounded-sm text-sm"
                />
                <input
                  type="text"
                  value={faqCatHi}
                  onChange={(e) => setFaqCatHi(e.target.value)}
                  placeholder="Category (HI)"
                  className="px-3 py-2 bg-[#F8F6F0] border border-[#DFD8C8] rounded-sm text-sm"
                />
              </div>

              <input
                type="text"
                value={faqQEn}
                onChange={(e) => setFaqQEn(e.target.value)}
                placeholder="Question (English) *"
                className="w-full px-3 py-2 bg-[#F8F6F0] border border-[#DFD8C8] rounded-sm text-sm"
                required
              />
              <input
                type="text"
                value={faqQHi}
                onChange={(e) => setFaqQHi(e.target.value)}
                placeholder="Question (Hindi) *"
                className="w-full px-3 py-2 bg-[#F8F6F0] border border-[#DFD8C8] rounded-sm text-sm"
                required
              />
              <textarea
                rows={3}
                value={faqAEn}
                onChange={(e) => setFaqAEn(e.target.value)}
                placeholder="Answer (English) *"
                className="w-full px-3 py-2 bg-[#F8F6F0] border border-[#DFD8C8] rounded-sm text-sm"
                required
              />
              <textarea
                rows={3}
                value={faqAHi}
                onChange={(e) => setFaqAHi(e.target.value)}
                placeholder="Answer (Hindi) *"
                className="w-full px-3 py-2 bg-[#F8F6F0] border border-[#DFD8C8] rounded-sm text-sm"
                required
              />

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111111] text-[#C6A04A] text-sm font-semibold rounded-sm cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{editingFaqId ? 'Update FAQ' : 'Add FAQ'}</span>
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {faqs.map((f) => (
                <div
                  key={f.id}
                  className="bg-white border border-[#E6E1D6] p-4 rounded-sm flex items-start justify-between gap-4"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-[#C6A04A] font-semibold">
                      {f.category.en} / {f.category.hi}
                    </span>
                    <h3 className="font-semibold text-sm text-[#111111]">{f.question.en}</h3>
                    <p className="text-xs text-[#5A5852]">{f.question.hi}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditFaq(f)}
                      className="p-2 border border-[#DFD8C8] rounded-sm hover:border-[#C6A04A] cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4 text-[#111111]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteFaq(f.id)}
                      className="p-2 border border-[#DFD8C8] rounded-sm hover:border-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4 text-red-700" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: CHAMBER & PHOTO SETTINGS */}
        {activeTab === 'settings' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-[#E6E1D6] p-6 rounded-sm space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif-legal text-2xl font-semibold text-[#111111]">
                  Chamber Contact Details
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setContactInfo(INITIAL_CONTACT_INFO);
                    notify('Contact info reset to verified defaults.');
                  }}
                  className="inline-flex items-center gap-1 text-xs text-[#6B675E] hover:text-[#111111] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Defaults</span>
                </button>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <label className="block text-xs font-semibold text-[#404040] mb-1">
                    Mobile / WhatsApp Number
                  </label>
                  <input
                    type="text"
                    value={contactInfo.mobile}
                    onChange={(e) =>
                      setContactInfo((prev) => ({
                        ...prev,
                        mobile: e.target.value,
                        whatsapp: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 bg-[#F8F6F0] border border-[#DFD8C8] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#404040] mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={contactInfo.email}
                    onChange={(e) =>
                      setContactInfo((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="w-full px-3 py-2 bg-[#F8F6F0] border border-[#DFD8C8] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#404040] mb-1">
                    Office Timings (English)
                  </label>
                  <input
                    type="text"
                    value={contactInfo.timings.en}
                    onChange={(e) =>
                      setContactInfo((prev) => ({
                        ...prev,
                        timings: { ...prev.timings, en: e.target.value },
                      }))
                    }
                    className="w-full px-3 py-2 bg-[#F8F6F0] border border-[#DFD8C8] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#404040] mb-1">
                    Office Timings (Hindi)
                  </label>
                  <input
                    type="text"
                    value={contactInfo.timings.hi}
                    onChange={(e) =>
                      setContactInfo((prev) => ({
                        ...prev,
                        timings: { ...prev.timings, hi: e.target.value },
                      }))
                    }
                    className="w-full px-3 py-2 bg-[#F8F6F0] border border-[#DFD8C8] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#404040] mb-1">
                    Google Maps URL
                  </label>
                  <input
                    type="url"
                    value={contactInfo.googleMapsUrl}
                    onChange={(e) =>
                      setContactInfo((prev) => ({
                        ...prev,
                        googleMapsUrl: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 bg-[#F8F6F0] border border-[#DFD8C8] rounded-sm"
                  />
                </div>
              </div>
            </div>

            {/* Photo Upload / Replacement Helper */}
            <div className="bg-white border border-[#E6E1D6] p-6 rounded-sm space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif-legal text-2xl font-semibold text-[#111111] flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-[#C6A04A]" />
                  <span>Advocate Photos</span>
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setPhotos(DEFAULT_PHOTOS);
                    notify('Reset to public/images/ defaults.');
                  }}
                  className="inline-flex items-center gap-1 text-xs text-[#6B675E] hover:text-[#111111] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Use Default Files</span>
                </button>
              </div>

              <p className="text-xs text-[#5A5852] leading-relaxed">
                For permanent deployment on GitHub &amp; Vercel, replace{' '}
                <code className="bg-[#F8F6F0] px-1">public/images/advocate-portrait.jpg</code> and{' '}
                <code className="bg-[#F8F6F0] px-1">public/images/advocate-library.jpg</code> with your original photos. You can also test your photos locally here:
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <img
                    src={photos.portraitUrl}
                    alt="Portrait preview"
                    className="w-full aspect-[4/5] object-cover object-top rounded-sm border border-[#DFD8C8]"
                  />
                  <label className="block text-center py-2 px-3 bg-[#F8F6F0] hover:bg-[#EAE5D9] border border-[#DFD8C8] rounded-sm text-xs font-semibold cursor-pointer">
                    Replace Hero Portrait
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handlePhotoUpload('portraitUrl', e.target.files?.[0])
                      }
                    />
                  </label>
                </div>

                <div className="space-y-2">
                  <img
                    src={photos.libraryUrl}
                    alt="Library preview"
                    className="w-full aspect-[4/5] object-cover object-center rounded-sm border border-[#DFD8C8]"
                  />
                  <label className="block text-center py-2 px-3 bg-[#F8F6F0] hover:bg-[#EAE5D9] border border-[#DFD8C8] rounded-sm text-xs font-semibold cursor-pointer">
                    Replace Library Photo
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handlePhotoUpload('libraryUrl', e.target.files?.[0])
                      }
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
