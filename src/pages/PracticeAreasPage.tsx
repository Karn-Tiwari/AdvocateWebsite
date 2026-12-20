import React from 'react';
import { Calendar, CheckCircle2, Info } from 'lucide-react';
import { PRACTICE_AREAS } from '../data/advocateData';
import { useApp } from '../context/AppContext';
import { PracticeIcon } from '../components/PracticeIcon';

export const PracticeAreasPage: React.FC = () => {
  const { lang, navigate } = useApp();

  return (
    <div className="bg-[#F8F6F0] min-h-screen">
      {/* Banner */}
      <section className="bg-[#111111] text-white py-14 sm:py-18 border-b border-[#C6A04A]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A04A]">
            {lang === 'hi' ? 'विधिक कार्य क्षेत्र' : 'AREAS OF PRACTICE'}
          </p>
          <h1 className="font-serif-legal text-4xl sm:text-5xl font-semibold mt-2">
            {lang === 'hi'
              ? 'जिला एवं सत्र न्यायालय कार्य क्षेत्र'
              : 'Practice Areas'}
          </h1>
          <p className="text-sm sm:text-base text-[#B9B3A5] mt-3 max-w-3xl leading-relaxed">
            {lang === 'hi'
              ? 'अधिवक्ता भीमसेन तिवारी (पंजीयन संख्या UP11479/2023) द्वारा जिला एवं सत्र न्यायालय, अयोध्या में संभाले जाने वाले मुख्य विधिक विषयों का तथ्यात्मक विवरण।'
              : 'Factual overview of legal matters handled at the District & Sessions Court, Ayodhya by Advocate Bheemsen Tiwari (Enrollment No. UP11479/2023).'}
          </p>
        </div>
      </section>

      {/* Advisory Note */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="bg-white border-l-4 border-[#C6A04A] border-y border-r border-[#E6E1D6] p-4 sm:p-5 rounded-sm flex items-start gap-3">
          <Info className="w-5 h-5 text-[#C6A04A] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#404040] leading-relaxed">
            {lang === 'hi'
              ? 'सूचना: नीचे दिए गए सभी विवरण केवल सामान्य जानकारी के लिए हैं और अधिवक्ता के अंतिम अनुमोदन एवं प्रत्येक प्रकरण के तथ्यात्मक परीक्षण के अधीन हैं। किसी भी विधिक परिणाम की कोई गारंटी नहीं दी जाती।'
              : 'Editorial Note: All practice area descriptions below are strictly informational, remain subject to Advocate Bheemsen Tiwari’s review and confirmation, and do not promise or guarantee any legal outcome.'}
          </p>
        </div>
      </div>

      {/* Practice Cards */}
      <section className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {PRACTICE_AREAS.map((area, index) => (
            <div
              key={area.id}
              id={area.slug}
              className="bg-white border border-[#E6E1D6] hover:border-[#C6A04A]/70 rounded-sm p-6 sm:p-8 transition-colors"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-sm bg-[#111111] flex items-center justify-center shrink-0">
                      <PracticeIcon name={area.iconName} className="w-5 h-5 text-[#C6A04A]" />
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.16em] text-[#C6A04A] font-semibold">
                        0{index + 1}
                      </span>
                      <h2 className="font-serif-legal text-2xl sm:text-3xl font-semibold text-[#111111]">
                        {area.title[lang]}
                      </h2>
                    </div>
                  </div>
                  <p className="text-sm text-[#4A4843] leading-relaxed">
                    {area.summary[lang]}
                  </p>
                </div>

                <div className="lg:col-span-8 lg:border-l lg:border-[#F0ECE2] lg:pl-8 space-y-4">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6B675E]">
                    {lang === 'hi'
                      ? 'सामान्य प्रक्रियात्मक क्षेत्र'
                      : 'Typical Procedural Scope'}
                  </h3>
                  <ul className="space-y-2.5">
                    {area.details[lang].map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-[#252525]">
                        <CheckCircle2 className="w-4 h-4 text-[#C6A04A] shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-3 border-t border-[#F5F2EA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="text-xs italic text-[#7A756B]">
                      {area.note[lang]}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate('/appointment')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111] hover:text-[#C6A04A] transition-colors cursor-pointer shrink-0"
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#C6A04A]" />
                      <span>
                        {lang === 'hi'
                          ? 'परामर्श का अनुरोध करें'
                          : 'Request Consultation'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
