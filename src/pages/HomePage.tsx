import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Scale,
} from 'lucide-react';
import { PRACTICE_AREAS, UI_COPY } from '../data/advocateData';
import { useApp } from '../context/AppContext';
import { PracticeIcon } from '../components/PracticeIcon';
import { FaqAccordion } from '../components/FaqAccordion';

export const HomePage: React.FC = () => {
  const { lang, navigate, articles, faqs, contactInfo, photos } = useApp();

  const publishedArticles = articles
    .filter((a) => a.status === 'published')
    .slice(0, 3);

  const whatsappText = encodeURIComponent(
    lang === 'hi'
      ? 'नमस्ते अधिवक्ता भीमसेन तिवारी जी, मुझे विधिक परामर्श के संबंध में जानकारी चाहिए।'
      : 'Hello Advocate Bheemsen Tiwari, I would like to request a legal consultation.'
  );

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#111111] text-white overflow-hidden">
        {/* Subtle architectural radial highlight */}
        <div
          className="absolute inset-0 pointer-events-none opacity-35"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 25%, rgba(198, 160, 74, 0.22), transparent 52%)',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#C6A04A]/45 bg-[#C6A04A]/10 rounded-sm text-[11px] sm:text-xs font-medium tracking-[0.12em] uppercase text-[#C6A04A]">
                <Scale className="w-3.5 h-3.5 shrink-0" />
                <span>{UI_COPY.hero.badge[lang]}</span>
              </div>

              <h1 className="font-serif-legal text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.12] tracking-tight text-white">
                {UI_COPY.hero.headline[lang]}
              </h1>

              <p className="text-base sm:text-lg text-[#CEC9BC] leading-relaxed max-w-2xl">
                {UI_COPY.hero.subtext[lang]}
              </p>

              {/* Chamber Micro Info */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#B9B3A5] pt-1">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#C6A04A]" />
                  {contactInfo.chamber[lang]}, {contactInfo.office[lang]}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#C6A04A]" />
                  {contactInfo.timings[lang]}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => navigate('/appointment')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C6A04A] hover:bg-[#b5903e] text-[#111111] font-semibold text-sm rounded-sm transition-colors cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{UI_COPY.hero.ctaPrimary[lang]}</span>
                </button>

                <a
                  href={`tel:+91${contactInfo.mobile}`}
                  className="inline-flex items-center gap-2 px-5 py-3.5 border border-white/25 hover:border-[#C6A04A] text-white hover:text-[#C6A04A] text-sm font-medium rounded-sm transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C6A04A]" />
                  <span>{UI_COPY.hero.ctaCall[lang]}</span>
                </a>

                <a
                  href={`https://wa.me/91${contactInfo.whatsapp}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 border border-white/25 hover:border-[#C6A04A] text-white hover:text-[#C6A04A] text-sm font-medium rounded-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#C6A04A]" />
                  <span>{UI_COPY.hero.ctaWhatsapp[lang]}</span>
                </a>
              </div>
            </div>

            {/* Right Framed Portrait */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative max-w-sm w-full">
                {/* Offset Gold Frame Accent */}
                <div className="absolute -inset-2.5 border border-[#C6A04A]/45 rounded-sm pointer-events-none translate-x-2 translate-y-2" />
                <div className="relative bg-[#1B1B1B] border border-[#C6A04A]/50 rounded-sm overflow-hidden shadow-2xl">
                  <div className="aspect-[4/5] w-full overflow-hidden bg-[#181818]">
                    <img
                      src={photos.portraitUrl}
                      alt={
                        lang === 'hi'
                          ? 'अधिवक्ता भीमसेन तिवारी - जिला एवं सत्र न्यायालय, अयोध्या'
                          : 'Advocate Bheemsen Tiwari - District & Sessions Court, Ayodhya'
                      }
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="px-5 py-4 bg-[#141414] border-t border-[#C6A04A]/30 flex items-center justify-between gap-2">
                    <div>
                      <p className="font-serif-legal text-lg font-semibold text-white">
                        {contactInfo.name[lang]}
                      </p>
                      <p className="text-xs text-[#C6A04A]">
                        {contactInfo.qualification} • {contactInfo.enrollmentNumber}
                      </p>
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.16em] text-[#B9B3A5] border border-white/15 px-2.5 py-1 rounded-sm">
                      {lang === 'hi' ? 'अयोध्या' : 'Ayodhya'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CREDENTIALS STRIP */}
      <section className="bg-white border-b border-[#E6E1D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="border-l-2 border-[#C6A04A] pl-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#6B675E] font-semibold">
                {UI_COPY.credentials.enrollmentLabel[lang]}
              </p>
              <p className="font-serif-legal text-xl sm:text-2xl font-semibold text-[#111111] mt-1">
                {contactInfo.enrollmentNumber}
              </p>
            </div>
            <div className="border-l-2 border-[#C6A04A] pl-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#6B675E] font-semibold">
                {UI_COPY.credentials.qualificationLabel[lang]}
              </p>
              <p className="font-serif-legal text-xl sm:text-2xl font-semibold text-[#111111] mt-1">
                {contactInfo.qualification}
              </p>
            </div>
            <div className="border-l-2 border-[#C6A04A] pl-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#6B675E] font-semibold">
                {UI_COPY.credentials.sinceLabel[lang]}
              </p>
              <p className="font-serif-legal text-xl sm:text-2xl font-semibold text-[#111111] mt-1">
                {contactInfo.practiceSince}
              </p>
            </div>
            <div className="border-l-2 border-[#C6A04A] pl-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#6B675E] font-semibold">
                {UI_COPY.credentials.chamberLabel[lang]}
              </p>
              <p className="font-serif-legal text-xl sm:text-2xl font-semibold text-[#111111] mt-1">
                {contactInfo.chamber[lang]}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRACTICE AREAS OVERVIEW */}
      <section className="py-16 sm:py-20 bg-[#F8F6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A04A]">
              {UI_COPY.sections.practiceTag[lang]}
            </p>
            <h2 className="font-serif-legal text-3xl sm:text-4xl font-semibold text-[#111111] mt-2">
              {UI_COPY.sections.practiceHeading[lang]}
            </h2>
            <p className="text-sm sm:text-base text-[#5A5852] mt-3 leading-relaxed">
              {UI_COPY.sections.practiceSub[lang]}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRACTICE_AREAS.map((area) => (
              <div
                key={area.id}
                className="bg-white border border-[#E6E1D6] hover:border-[#C6A04A] p-6 sm:p-7 rounded-sm transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-11 h-11 rounded-sm bg-[#111111] flex items-center justify-center mb-5 group-hover:bg-[#1E1E1E] transition-colors">
                    <PracticeIcon name={area.iconName} className="w-5 h-5 text-[#C6A04A]" />
                  </div>
                  <h3 className="font-serif-legal text-2xl font-semibold text-[#111111]">
                    {area.title[lang]}
                  </h3>
                  <p className="text-sm text-[#4A4843] mt-2.5 leading-relaxed">
                    {area.summary[lang]}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-[#F0ECE2] flex items-center justify-between">
                  <span className="text-[11px] text-[#7A756B]">
                    {lang === 'hi' ? 'अधिवक्ता पुष्टि के अधीन' : 'Subject to confirmation'}
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate('/practice-areas')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#111111] hover:text-[#C6A04A] transition-colors cursor-pointer"
                  >
                    <span>{lang === 'hi' ? 'विवरण' : 'Details'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => navigate('/practice-areas')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#111111] hover:bg-[#252525] text-[#C6A04A] border border-[#C6A04A]/50 text-sm font-semibold rounded-sm transition-colors cursor-pointer"
            >
              <span>{UI_COPY.sections.viewAllPractice[lang]}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. ABOUT PREVIEW */}
      <section className="py-16 sm:py-20 bg-white border-y border-[#E6E1D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="relative border border-[#C6A04A]/40 p-2 bg-[#F8F6F0] rounded-sm">
                <div className="aspect-[4/3] overflow-hidden rounded-sm bg-[#EAE5D9]">
                  <img
                    src={photos.libraryUrl}
                    alt={
                      lang === 'hi'
                        ? 'विधिक अध्ययन करते हुए अधिवक्ता भीमसेन तिवारी'
                        : 'Advocate Bheemsen Tiwari reviewing legal records'
                    }
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A04A]">
                {UI_COPY.sections.aboutTag[lang]}
              </p>
              <h2 className="font-serif-legal text-3xl sm:text-4xl font-semibold text-[#111111] leading-snug">
                {UI_COPY.sections.aboutHeading[lang]}
              </h2>
              <p className="text-sm sm:text-base text-[#404040] leading-relaxed">
                {UI_COPY.sections.aboutBody1[lang]}
              </p>
              <p className="text-sm sm:text-base text-[#404040] leading-relaxed">
                {UI_COPY.sections.aboutBody2[lang]}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-[#F8F6F0] border border-[#E6E1D6] rounded-sm">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#6B675E] font-semibold">
                    {UI_COPY.credentials.courtLabel[lang]}
                  </p>
                  <p className="text-sm font-semibold text-[#111111] mt-1">
                    {contactInfo.court[lang]}
                  </p>
                </div>
                <div className="p-4 bg-[#F8F6F0] border border-[#E6E1D6] rounded-sm">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#6B675E] font-semibold">
                    {UI_COPY.credentials.languagesLabel[lang]}
                  </p>
                  <p className="text-sm font-semibold text-[#111111] mt-1">
                    {contactInfo.languages[lang]}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] hover:text-[#C6A04A] border-b-2 border-[#C6A04A] pb-1 transition-colors cursor-pointer"
                >
                  <span>{UI_COPY.sections.readFullProfile[lang]}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CHAMBER LOCATION & CONTACT BAND */}
      <section className="py-14 bg-[#111111] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A04A]">
                {lang === 'hi' ? 'चेंबर एवं संपर्क विवरण' : 'CHAMBER & TIMINGS'}
              </p>
              <h2 className="font-serif-legal text-2xl sm:text-3xl font-semibold text-white">
                {contactInfo.office[lang]}
              </h2>
              <p className="text-sm text-[#B9B3A5]">
                {contactInfo.chamber[lang]}, {contactInfo.location[lang]}
              </p>
            </div>

            <div className="space-y-2.5 text-sm text-[#CEC9BC]">
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#C6A04A] shrink-0" />
                <span>{contactInfo.timings[lang]}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C6A04A] shrink-0" />
                <a
                  href={`tel:+91${contactInfo.mobile}`}
                  className="hover:text-[#C6A04A] transition-colors"
                >
                  +91 {contactInfo.mobile}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C6A04A] shrink-0" />
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="hover:text-[#C6A04A] transition-colors break-all"
                >
                  {contactInfo.email}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap lg:justify-end gap-3">
              <a
                href={contactInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#C6A04A]/60 text-[#C6A04A] hover:bg-[#C6A04A] hover:text-[#111111] text-sm font-semibold rounded-sm transition-colors"
              >
                <MapPin className="w-4 h-4" />
                <span>{lang === 'hi' ? 'गूगल मैप्स देखें' : 'Google Maps'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 text-white text-sm font-medium rounded-sm transition-colors cursor-pointer"
              >
                <span>{lang === 'hi' ? 'संपर्क पृष्ठ' : 'Contact Page'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LEGAL AWARENESS BLOG PREVIEW */}
      <section className="py-16 sm:py-20 bg-[#F8F6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A04A]">
                {UI_COPY.sections.blogTag[lang]}
              </p>
              <h2 className="font-serif-legal text-3xl sm:text-4xl font-semibold text-[#111111] mt-2">
                {UI_COPY.sections.blogHeading[lang]}
              </h2>
              <p className="text-xs text-[#7A756B] mt-2">
                {UI_COPY.sections.blogDraftNotice[lang]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/blog')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] hover:text-[#C6A04A] transition-colors cursor-pointer shrink-0"
            >
              <span>{UI_COPY.sections.viewAllArticles[lang]}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {publishedArticles.map((article) => (
              <article
                key={article.id}
                className="bg-white border border-[#E6E1D6] hover:border-[#C6A04A] rounded-sm p-6 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#C6A04A]">
                      {article.category[lang]}
                    </span>
                    {!article.isApprovedByAdvocate && (
                      <span className="text-[10px] px-2 py-0.5 bg-[#F8F6F0] border border-[#DFD8C8] text-[#6B675E] rounded-sm">
                        {lang === 'hi' ? 'प्रारूप' : 'Draft'}
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif-legal text-xl font-semibold text-[#111111] leading-snug">
                    {article.title[lang]}
                  </h3>
                  <p className="text-sm text-[#5A5852] mt-2.5 line-clamp-3 leading-relaxed">
                    {article.excerpt[lang]}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-[#F0ECE2] flex items-center justify-between text-xs">
                  <span className="text-[#7A756B] inline-flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-[#C6A04A]" />
                    {article.readTimeMinutes}{' '}
                    {lang === 'hi' ? 'मिनट पठन' : 'min read'}
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate(`/blog/${article.slug}`)}
                    className="inline-flex items-center gap-1 font-semibold text-[#111111] hover:text-[#C6A04A] transition-colors cursor-pointer"
                  >
                    <span>{UI_COPY.sections.readArticle[lang]}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ PREVIEW */}
      <section className="py-16 sm:py-20 bg-white border-t border-[#E6E1D6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A04A]">
              {UI_COPY.sections.faqTag[lang]}
            </p>
            <h2 className="font-serif-legal text-3xl sm:text-4xl font-semibold text-[#111111] mt-2">
              {UI_COPY.sections.faqHeading[lang]}
            </h2>
          </div>

          <FaqAccordion items={faqs.slice(0, 5)} lang={lang} />

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => navigate('/faq')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] hover:text-[#C6A04A] border-b border-[#C6A04A] pb-0.5 transition-colors cursor-pointer"
            >
              <span>{UI_COPY.sections.viewAllFaq[lang]}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 8. APPOINTMENT CTA SECTION */}
      <section className="py-16 bg-[#111111] text-white border-t border-[#C6A04A]/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <Scale className="w-8 h-8 text-[#C6A04A] mx-auto" />
          <h2 className="font-serif-legal text-3xl sm:text-4xl font-semibold">
            {UI_COPY.sections.ctaBannerTitle[lang]}
          </h2>
          <p className="text-sm sm:text-base text-[#B9B3A5] max-w-2xl mx-auto leading-relaxed">
            {UI_COPY.sections.ctaBannerSub[lang]}
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3.5">
            <button
              type="button"
              onClick={() => navigate('/appointment')}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#C6A04A] hover:bg-[#b5903e] text-[#111111] font-semibold text-sm rounded-sm transition-colors cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>{UI_COPY.hero.ctaPrimary[lang]}</span>
            </button>
            <a
              href={`https://wa.me/91${contactInfo.whatsapp}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#C6A04A]/60 text-[#C6A04A] hover:bg-white/5 text-sm font-semibold rounded-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{UI_COPY.hero.ctaWhatsapp[lang]}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
