import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_PHOTOS,
  INITIAL_ARTICLES,
  INITIAL_CONTACT_INFO,
  INITIAL_FAQS,
} from '../data/advocateData';
import {
  AppointmentRequest,
  BlogArticle,
  CustomPhotos,
  FaqItem,
  Language,
  SiteContactInfo,
} from '../types/legal';

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  currentPath: string;
  navigate: (path: string) => void;
  articles: BlogArticle[];
  setArticles: React.Dispatch<React.SetStateAction<BlogArticle[]>>;
  faqs: FaqItem[];
  setFaqs: React.Dispatch<React.SetStateAction<FaqItem[]>>;
  appointments: AppointmentRequest[];
  addAppointment: (req: Omit<AppointmentRequest, 'id' | 'submittedAt' | 'status'>) => AppointmentRequest;
  updateAppointmentStatus: (id: string, status: AppointmentRequest['status']) => void;
  contactInfo: SiteContactInfo;
  setContactInfo: React.Dispatch<React.SetStateAction<SiteContactInfo>>;
  photos: CustomPhotos;
  setPhotos: React.Dispatch<React.SetStateAction<CustomPhotos>>;
  bciAccepted: boolean;
  acceptBciNotice: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('bt_lang');
      return saved === 'hi' ? 'hi' : 'en';
    } catch {
      return 'en';
    }
  });

  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });

  const [articles, setArticles] = useState<BlogArticle[]>(() =>
    readStorage<BlogArticle[]>('bt_articles_v1', INITIAL_ARTICLES)
  );
  const [faqs, setFaqs] = useState<FaqItem[]>(() =>
    readStorage<FaqItem[]>('bt_faqs_v1', INITIAL_FAQS)
  );
  const [appointments, setAppointments] = useState<AppointmentRequest[]>(() =>
    readStorage<AppointmentRequest[]>('bt_appointments_v1', [])
  );
  const [contactInfo, setContactInfo] = useState<SiteContactInfo>(() =>
    readStorage<SiteContactInfo>('bt_contact_v1', INITIAL_CONTACT_INFO)
  );
  const [photos, setPhotos] = useState<CustomPhotos>(() =>
    readStorage<CustomPhotos>('bt_photos_v1', DEFAULT_PHOTOS)
  );

  const [bciAccepted, setBciAccepted] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('bt_bci_ack') === 'true';
    } catch {
      return false;
    }
  });

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      localStorage.setItem('bt_lang', next);
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = next === 'hi' ? 'hi' : 'en';
  };

  const toggleLang = () => setLang(lang === 'en' ? 'hi' : 'en');

  useEffect(() => {
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('bt_articles_v1', JSON.stringify(articles));
    } catch {
      // ignore
    }
  }, [articles]);

  useEffect(() => {
    try {
      localStorage.setItem('bt_faqs_v1', JSON.stringify(faqs));
    } catch {
      // ignore
    }
  }, [faqs]);

  useEffect(() => {
    try {
      localStorage.setItem('bt_appointments_v1', JSON.stringify(appointments));
    } catch {
      // ignore
    }
  }, [appointments]);

  useEffect(() => {
    try {
      localStorage.setItem('bt_contact_v1', JSON.stringify(contactInfo));
    } catch {
      // ignore
    }
  }, [contactInfo]);

  useEffect(() => {
    try {
      localStorage.setItem('bt_photos_v1', JSON.stringify(photos));
    } catch {
      // ignore
    }
  }, [photos]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname || '/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (path: string) => {
    if (path === currentPath) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  // Dynamic SEO title & meta description per route and language
  useEffect(() => {
    const baseName =
      lang === 'hi'
        ? 'अधिवक्ता भीमसेन तिवारी | जिला एवं सत्र न्यायालय, अयोध्या'
        : 'Advocate Bheemsen Tiwari | District & Sessions Court, Ayodhya';

    const routeMeta: Record<string, { title: string; desc: string }> = {
      '/': {
        title: baseName,
        desc:
          lang === 'hi'
            ? 'अधिवक्ता भीमसेन तिवारी (LLB, पंजीयन UP11479/2023), जिला एवं सत्र न्यायालय, अयोध्या, उत्तर प्रदेश। चेंबर: शेड संख्या 6।'
            : 'Informational website of Advocate Bheemsen Tiwari (LLB, Enrollment UP11479/2023), practicing at District & Sessions Court, Ayodhya, UP. Chamber: Shed Number 6.',
      },
      '/about': {
        title: `${lang === 'hi' ? 'परिचय' : 'About Advocate'} | ${baseName}`,
        desc:
          lang === 'hi'
            ? 'अधिवक्ता भीमसेन तिवारी का विधिक परिचय, योग्यता (LLB), पंजीयन संख्या UP11479/2023 एवं चेंबर विवरण।'
            : 'Profile, educational qualification (LLB), Bar Enrollment UP11479/2023, and court practice details of Advocate Bheemsen Tiwari.',
      },
      '/practice-areas': {
        title: `${lang === 'hi' ? 'कार्य क्षेत्र' : 'Practice Areas'} | ${baseName}`,
        desc:
          lang === 'hi'
            ? 'आपराधिक विधि, दीवानी विधि, संपत्ति विवाद, जमानत मामले एवं पारिवारिक विधि संबंधी जानकारी।'
            : 'Practice areas including Criminal Law, Civil Law, Property Disputes, Bail Matters, and Family Law at District & Sessions Court, Ayodhya.',
      },
      '/blog': {
        title: `${lang === 'hi' ? 'विधिक जागरूकता' : 'Legal Awareness Blog'} | ${baseName}`,
        desc:
          lang === 'hi'
            ? 'हिन्दी एवं अंग्रेजी में विधिक जागरूकता और प्रक्रियात्मक जानकारी पर आधारित लेख।'
            : 'Bilingual legal awareness articles and procedural guides in Hindi and English.',
      },
      '/faq': {
        title: `${lang === 'hi' ? 'सामान्य प्रश्न' : 'FAQ'} | ${baseName}`,
        desc:
          lang === 'hi'
            ? 'परामर्श, आवश्यक दस्तावेज़, चेंबर स्थान एवं कार्यालय समय से जुड़े सामान्य प्रश्न।'
            : 'Frequently asked questions regarding consultations, documents, chamber location, and office timings.',
      },
      '/contact': {
        title: `${lang === 'hi' ? 'संपर्क' : 'Contact'} | ${baseName}`,
        desc:
          lang === 'hi'
            ? 'चेंबर शेड संख्या 6, अयोध्या जिला न्यायालय। मोबाइल/व्हाट्सएप: 9838245226।'
            : 'Contact Advocate Bheemsen Tiwari at Chamber Shed Number 6, Ayodhya District Court. Call or WhatsApp: 9838245226.',
      },
      '/appointment': {
        title: `${lang === 'hi' ? 'परामर्श अनुरोध' : 'Request Consultation'} | ${baseName}`,
        desc:
          lang === 'hi'
            ? 'अधिवक्ता भीमसेन तिवारी से विधिक परामर्श हेतु ऑनलाइन अनुरोध भेजें।'
            : 'Submit an appointment request for legal consultation with Advocate Bheemsen Tiwari in Ayodhya.',
      },
      '/privacy-policy': {
        title: `${lang === 'hi' ? 'गोपनीयता नीति' : 'Privacy Policy'} | ${baseName}`,
        desc: 'Privacy Policy for Advocate Bheemsen Tiwari website.',
      },
      '/legal-disclaimer': {
        title: `${lang === 'hi' ? 'विधिक अस्वीकरण' : 'Legal Disclaimer'} | ${baseName}`,
        desc: 'Legal Disclaimer for Advocate Bheemsen Tiwari website.',
      },
      '/professional-conduct': {
        title: `${lang === 'hi' ? 'व्यावसायिक आचरण' : 'Professional Conduct Disclaimer'} | ${baseName}`,
        desc: 'Bar Council of India Rule 36 Professional Conduct Disclaimer.',
      },
      '/admin': {
        title: `Admin Dashboard | ${baseName}`,
        desc: 'Restricted administrative console.',
      },
    };

    const meta = routeMeta[currentPath] || {
      title: baseName,
      desc: routeMeta['/'].desc,
    };

    if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.replace('/blog/', '');
      const found = articles.find((a) => a.slug === slug);
      if (found) {
        document.title = `${found.title[lang]} | ${baseName}`;
        const descEl = document.querySelector('meta[name="description"]');
        if (descEl) descEl.setAttribute('content', found.excerpt[lang]);
        return;
      }
    }

    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.desc);
  }, [currentPath, lang, articles]);

  const addAppointment = (
    req: Omit<AppointmentRequest, 'id' | 'submittedAt' | 'status'>
  ): AppointmentRequest => {
    const newReq: AppointmentRequest = {
      ...req,
      id: `apt-${Date.now()}`,
      submittedAt: new Date().toISOString(),
      status: 'pending',
    };
    setAppointments((prev) => [newReq, ...prev]);
    return newReq;
  };

  const updateAppointmentStatus = (
    id: string,
    status: AppointmentRequest['status']
  ) => {
    setAppointments((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  const acceptBciNotice = () => {
    setBciAccepted(true);
    try {
      sessionStorage.setItem('bt_bci_ack', 'true');
    } catch {
      // ignore
    }
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        currentPath,
        navigate,
        articles,
        setArticles,
        faqs,
        setFaqs,
        appointments,
        addAppointment,
        updateAppointmentStatus,
        contactInfo,
        setContactInfo,
        photos,
        setPhotos,
        bciAccepted,
        acceptBciNotice,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
