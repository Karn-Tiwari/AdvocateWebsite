import React from 'react';
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { UI_COPY } from '../data/advocateData';
import { useApp } from '../context/AppContext';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  const { lang, navigate, contactInfo } = useApp();

  const whatsappText = encodeURIComponent(
    lang === 'hi'
      ? 'नमस्ते अधिवक्ता भीमसेन तिवारी जी, मुझे विधिक परामर्श के संबंध में जानकारी चाहिए।'
      : 'Hello Advocate Bheemsen Tiwari, I would like to request a legal consultation.'
  );

  const linkHandler = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <footer className="bg-[#111111] text-[#E6E1D6] border-t border-[#C6A04A]/30 pb-20 md:pb-0">
      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & Credentials */}
          <div className="space-y-4">
            <BrandLogo variant="dark" lang={lang} />
            <p className="text-xs leading-relaxed text-[#B9B3A5]">
              {lang === 'hi'
                ? 'जिला एवं सत्र न्यायालय, अयोध्या (उत्तर प्रदेश) में वर्ष 2023 से विधि व्यवसाय। आपराधिक, दीवानी, संपत्ति, जमानत एवं पारिवारिक मामलों में तथ्यपरक विधिक मार्गदर्शन।'
                : 'Practicing at the District & Sessions Court, Ayodhya, Uttar Pradesh since 2023. Dedicated to factual legal guidance in Criminal, Civil, Property, Bail, and Family matters.'}
            </p>
            <div className="inline-block border border-[#C6A04A]/40 bg-white/[0.03] px-3 py-1.5 rounded-sm text-[11px] text-[#C6A04A]">
              {lang === 'hi'
                ? `बार पंजीयन: ${contactInfo.enrollmentNumber} • LLB`
                : `Bar Enrollment: ${contactInfo.enrollmentNumber} • LLB`}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-serif-legal text-lg font-semibold text-white mb-4 tracking-wide">
              {UI_COPY.footer.quickLinks[lang]}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { path: '/', label: UI_COPY.nav.home[lang] },
                { path: '/about', label: UI_COPY.nav.about[lang] },
                { path: '/practice-areas', label: UI_COPY.nav.practice[lang] },
                { path: '/blog', label: UI_COPY.nav.blog[lang] },
                { path: '/faq', label: UI_COPY.nav.faq[lang] },
                { path: '/appointment', label: UI_COPY.nav.appointment[lang] },
                { path: '/contact', label: UI_COPY.nav.contact[lang] },
              ].map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={linkHandler(item.path)}
                    className="text-[#B9B3A5] hover:text-[#C6A04A] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Chamber & Contact */}
          <div>
            <h3 className="font-serif-legal text-lg font-semibold text-white mb-4 tracking-wide">
              {UI_COPY.footer.chamberDetails[lang]}
            </h3>
            <ul className="space-y-3 text-sm text-[#B9B3A5]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C6A04A] shrink-0 mt-0.5" />
                <span>
                  {contactInfo.chamber[lang]}, {contactInfo.office[lang]},{' '}
                  {contactInfo.location[lang]}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#C6A04A] shrink-0 mt-0.5" />
                <span>{contactInfo.timings[lang]}</span>
              </li>
              <li>
                <a
                  href={`tel:+91${contactInfo.mobile}`}
                  className="flex items-center gap-2.5 hover:text-[#C6A04A] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C6A04A] shrink-0" />
                  <span>+91 {contactInfo.mobile}</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/91${contactInfo.whatsapp}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-[#C6A04A] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#C6A04A] shrink-0" />
                  <span>WhatsApp: +91 {contactInfo.whatsapp}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-center gap-2.5 hover:text-[#C6A04A] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#C6A04A] shrink-0" />
                  <span>{contactInfo.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={contactInfo.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#C6A04A] hover:underline pt-1"
                >
                  <span>
                    {lang === 'hi' ? 'गूगल मैप्स पर देखें' : 'Open on Google Maps'}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Policies & Compliance */}
          <div>
            <h3 className="font-serif-legal text-lg font-semibold text-white mb-4 tracking-wide">
              {UI_COPY.footer.complianceLinks[lang]}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="/privacy-policy"
                  onClick={linkHandler('/privacy-policy')}
                  className="text-[#B9B3A5] hover:text-[#C6A04A] transition-colors"
                >
                  {UI_COPY.footer.privacy[lang]}
                </a>
              </li>
              <li>
                <a
                  href="/legal-disclaimer"
                  onClick={linkHandler('/legal-disclaimer')}
                  className="text-[#B9B3A5] hover:text-[#C6A04A] transition-colors"
                >
                  {UI_COPY.footer.legalDisclaimer[lang]}
                </a>
              </li>
              <li>
                <a
                  href="/professional-conduct"
                  onClick={linkHandler('/professional-conduct')}
                  className="text-[#B9B3A5] hover:text-[#C6A04A] transition-colors"
                >
                  {UI_COPY.footer.professionalConduct[lang]}
                </a>
              </li>
              <li className="pt-2">
                <a
                  href="/admin"
                  onClick={linkHandler('/admin')}
                  className="text-xs text-[#888378] hover:text-[#C6A04A] transition-colors"
                >
                  {UI_COPY.footer.adminLink[lang]}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* BCI Disclaimer Box */}
        <div className="mt-12 p-5 bg-white/[0.03] border border-[#C6A04A]/25 rounded-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A04A] mb-1.5">
            {UI_COPY.footer.disclaimerTitle[lang]}
          </p>
          <p className="text-xs text-[#B9B3A5] leading-relaxed">
            {UI_COPY.footer.disclaimerText[lang]}
          </p>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#888378]">
          <p>
            © {new Date().getFullYear()} {UI_COPY.footer.copyright[lang]}
          </p>
          <p>
            {contactInfo.chamber[lang]} • {contactInfo.court[lang]}
          </p>
        </div>
      </div>
    </footer>
  );
};
