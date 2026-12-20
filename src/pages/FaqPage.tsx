import React from 'react';
import { Calendar, MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FaqAccordion } from '../components/FaqAccordion';

export const FaqPage: React.FC = () => {
  const { lang, navigate, faqs, contactInfo } = useApp();

  const whatsappText = encodeURIComponent(
    lang === 'hi'
      ? 'नमस्ते अधिवक्ता भीमसेन तिवारी जी, मुझे विधिक परामर्श के संबंध में प्रश्न पूछना है।'
      : 'Hello Advocate Bheemsen Tiwari, I have a question regarding a legal consultation.'
  );

  return (
    <div className="bg-[#F8F6F0] min-h-screen">
      <section className="bg-[#111111] text-white py-14 sm:py-18 border-b border-[#C6A04A]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A04A]">
            {lang === 'hi' ? 'सामान्य प्रश्न' : 'FREQUENTLY ASKED QUESTIONS'}
          </p>
          <h1 className="font-serif-legal text-4xl sm:text-5xl font-semibold mt-2">
            {lang === 'hi'
              ? 'परामर्श एवं चेंबर संबंधी प्रश्न'
              : 'Frequently Asked Questions'}
          </h1>
          <p className="text-sm sm:text-base text-[#B9B3A5] mt-3 max-w-2xl">
            {lang === 'hi'
              ? 'चेंबर स्थान, कार्यालय समय, आवश्यक दस्तावेज़ एवं परामर्श प्रक्रिया से जुड़े सामान्य उत्तर।'
              : 'Clear answers regarding consultation requests, documents to carry, chamber location, and office hours.'}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <FaqAccordion items={faqs} lang={lang} />

          <div className="bg-white border border-[#E6E1D6] p-6 sm:p-8 rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div>
              <h2 className="font-serif-legal text-2xl font-semibold text-[#111111]">
                {lang === 'hi'
                  ? 'कोई अन्य प्रश्न है?'
                  : 'Have another procedural question?'}
              </h2>
              <p className="text-sm text-[#5A5852] mt-1">
                {lang === 'hi'
                  ? 'कार्यालय समय में सीधे संपर्क करें या परामर्श अनुरोध भेजें।'
                  : 'Reach out during office hours or submit a consultation request.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigate('/appointment')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111111] text-[#C6A04A] text-xs sm:text-sm font-semibold rounded-sm cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>{lang === 'hi' ? 'परामर्श अनुरोध' : 'Request Consultation'}</span>
              </button>
              <a
                href={`https://wa.me/91${contactInfo.whatsapp}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#DFD8C8] hover:border-[#C6A04A] text-[#111111] text-xs sm:text-sm font-semibold rounded-sm"
              >
                <MessageCircle className="w-4 h-4 text-[#C6A04A]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
