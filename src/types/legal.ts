export type Language = 'en' | 'hi';

export interface BilingualText {
  en: string;
  hi: string;
}

export interface PracticeArea {
  id: string;
  slug: string;
  iconName: 'scale' | 'landmark' | 'home' | 'shield' | 'users' | 'file';
  title: BilingualText;
  summary: BilingualText;
  details: {
    en: string[];
    hi: string[];
  };
  note: BilingualText;
}

export interface BlogArticle {
  id: string;
  slug: string;
  category: BilingualText;
  title: BilingualText;
  excerpt: BilingualText;
  content: {
    en: string[];
    hi: string[];
  };
  publishedAt: string;
  readTimeMinutes: number;
  status: 'draft' | 'published';
  isApprovedByAdvocate: boolean;
}

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
  category: BilingualText;
}

export interface AppointmentRequest {
  id: string;
  fullName: string;
  mobile: string;
  caseType: string;
  message: string;
  consentAccepted: boolean;
  submittedAt: string;
  status: 'pending' | 'contacted' | 'scheduled' | 'archived';
}

export interface SiteContactInfo {
  name: BilingualText;
  enrollmentNumber: string;
  court: BilingualText;
  practiceSince: string;
  qualification: string;
  languages: BilingualText;
  location: BilingualText;
  office: BilingualText;
  chamber: BilingualText;
  mobile: string;
  whatsapp: string;
  email: string;
  timings: BilingualText;
  googleMapsUrl: string;
}

export interface CustomPhotos {
  portraitUrl: string;
  libraryUrl: string;
}
