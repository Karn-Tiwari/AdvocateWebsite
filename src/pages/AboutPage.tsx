import React from 'react';
import { Award, BookOpen, Calendar, Clock, Globe, Landmark, MapPin, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AboutPage: React.FC = () => {
  const { lang, navigate, contactInfo, photos } = useApp();

  const credentials = [
    {
      icon: Award,
      label: lang === 'hi' ? 'अधिवक्ता का नाम' : 'Full Name',
      value: contactInfo.name[lang],
    },
    {
      icon: BookOpen,
      label: lang === 'hi' ? 'शैक्षणिक योग्यता' : 'Educational Qualification',
      value: contactInfo.qualification,
    },
    {
      icon: ShieldCheck,
      label: lang === 'hi' ? 'बार पंजीयन संख्या' : 'Enrollment Number',
      value: contactInfo.enrollmentNumber,
    },
    {
      icon: Calendar,
      label: lang === 'hi' ? 'विधि व्यवसाय प्रारंभ' : 'Practice Since',
      value: contactInfo.practiceSince,
    },
    {
      icon: Landmark,
      label: lang === 'hi' ? 'न्यायालय' : 'Practicing Court',
      value: contactInfo.court[lang],
    },
    {
      icon: Globe,
      label: lang === 'hi' ? 'कार्य भाषाएं' : 'Languages',
      value: contactInfo.languages[lang],
    },
    {
      icon: MapPin,
      label: lang === 'hi' ? 'चेंबर पता' : 'Chamber Address',
      value: `${contactInfo.chamber[lang]}, ${contactInfo.office[lang]}, ${contactInfo.location[lang]}`,
    },
    {
      icon: Clock,
      label: lang === 'hi' ? 'कार्यालय समय' : 'Office Timings',
      value: contactInfo.timings[lang],
    },
  ];

  return (
    <div className="bg-[#F8F6F0] min-h-screen">
      {/* Header Banner */}
      <section className="bg-[#111111] text-white py-14 sm:py-18 border-b border-[#C6A04A]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A04A]">
            {lang === 'hi' ? 'अधिवक्ता परिचय' : 'ABOUT THE ADVOCATE'}
          </p>
          <h1 className="font-serif-legal text-4xl sm:text-5xl font-semibold mt-2">
            {contactInfo.name[lang]}
          </h1>
          <p className="text-sm sm:text-base text-[#B9B3A5] mt-3 max-w-2xl">
            {lang === 'hi'
              ? `LLB • पंजीयन संख्या ${contactInfo.enrollmentNumber} • ${contactInfo.court.hi}`
              : `LLB • Enrollment No. ${contactInfo.enrollmentNumber} • ${contactInfo.court.en}`}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Portrait Column */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-white border border-[#C6A04A]/40 p-2.5 rounded-sm shadow-sm">
                <div className="aspect-[4/5] overflow-hidden rounded-sm bg-[#181818]">
                  <img
                    src={photos.portraitUrl}
                    alt={contactInfo.name[lang]}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="bg-white border border-[#E6E1D6] p-2.5 rounded-sm shadow-sm">
                <div className="aspect-[4/3] overflow-hidden rounded-sm bg-[#EAE5D9]">
                  <img
                    src={photos.libraryUrl}
                    alt={
                      lang === 'hi'
                        ? 'विधिक पुस्तकालय में अधिवक्ता भीमसेन तिवारी'
                        : 'Advocate Bheemsen Tiwari in law library'
                    }
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>

            {/* Bio & Structured Table Column */}
            <div className="lg:col-span-7 space-y-8">
              <div className="bg-white border border-[#E6E1D6] p-6 sm:p-8 rounded-sm space-y-5">
                <h2 className="font-serif-legal text-2xl sm:text-3xl font-semibold text-[#111111]">
                  {lang === 'hi' ? 'व्यावसायिक परिचय' : 'Professional Introduction'}
                </h2>

                {lang === 'hi' ? (
                  <div className="space-y-4 text-sm sm:text-base text-[#3A3834] leading-relaxed">
                    <p>
                      अधिवक्ता भीमसेन तिवारी (LLB) ने वर्ष 2023 में विधि व्यवसाय प्रारंभ किया और वे बार पंजीयन संख्या{' '}
                      <strong className="text-[#111111]">UP11479/2023</strong> के अंतर्गत पंजीकृत हैं। वे वर्तमान में{' '}
                      <strong className="text-[#111111]">जिला एवं सत्र न्यायालय, अयोध्या, उत्तर प्रदेश</strong> में विधि अभ्यास कर रहे हैं।
                    </p>
                    <p>
                      उनका चेंबर अयोध्या जिला न्यायालय परिसर में{' '}
                      <strong className="text-[#111111]">शेड संख्या 6</strong> में स्थित है, जहाँ वे सोमवार से शनिवार (प्रातः 10:00 बजे से सायं 6:00 बजे तक) पूर्व सूचना के साथ विधिक परामर्श के लिए उपलब्ध रहते हैं।
                    </p>
                    <p>
                      वे आपराधिक विधि, दीवानी विधि, संपत्ति विवाद, जमानत मामले एवं पारिवारिक विधि से जुड़े मामलों में विधिक मार्गदर्शन एवं न्यायालयीन प्रतिनिधित्व प्रदान करते हैं। अन्य विधिक प्रकरणों को स्वीकार करना तथ्यों के परीक्षण एवं अधिवक्ता की पुष्टि के अधीन रहता है।
                    </p>
                    <p>
                      हिन्दी एवं अंग्रेजी दोनों भाषाओं में दक्ष होने के कारण वे पक्षकारों को विधिक प्रक्रिया, आवश्यक दस्तावेज़ों तथा न्यायालयीन चरणों की जानकारी सरल और स्पष्ट रूप से समझाने पर विशेष ध्यान देते हैं।
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4 text-sm sm:text-base text-[#3A3834] leading-relaxed">
                    <p>
                      Advocate Bheemsen Tiwari holds an <strong className="text-[#111111]">LLB</strong> degree and was enrolled in{' '}
                      <strong className="text-[#111111]">2023</strong> under Enrollment Number{' '}
                      <strong className="text-[#111111]">UP11479/2023</strong>. He practices before the{' '}
                      <strong className="text-[#111111]">District &amp; Sessions Court, Ayodhya, Uttar Pradesh</strong>.
                    </p>
                    <p>
                      Operating from <strong className="text-[#111111]">Chamber Shed Number 6, Ayodhya District Court</strong>, he provides structured legal guidance and courtroom representation in Criminal Law, Civil Law, Property Disputes, Bail Matters, and Family Law. Other legal matters are taken up strictly subject to factual review and confirmation.
                    </p>
                    <p>
                      Fluent in both <strong className="text-[#111111]">Hindi and English</strong>, his practice emphasizes disciplined preparation of pleadings, careful review of documentary records, and transparent communication of court procedures in full adherence to Bar Council of India standards of professional conduct.
                    </p>
                  </div>
                )}
              </div>

              {/* Verified Credentials Grid */}
              <div className="bg-white border border-[#E6E1D6] p-6 sm:p-8 rounded-sm">
                <h3 className="font-serif-legal text-2xl font-semibold text-[#111111] mb-5">
                  {lang === 'hi' ? 'सत्यापित विधिक विवरण' : 'Verified Practice Credentials'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {credentials.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={idx}
                        className="p-4 bg-[#F8F6F0] border border-[#E6E1D6] rounded-sm flex items-start gap-3"
                      >
                        <Icon className="w-5 h-5 text-[#C6A04A] shrink-0 mt-0.5" />
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.14em] text-[#6B675E] font-semibold">
                            {item.label}
                          </p>
                          <p className="text-sm font-semibold text-[#111111] mt-0.5">
                            {item.value}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/appointment')}
                  className="px-6 py-3 bg-[#111111] hover:bg-[#252525] text-[#C6A04A] border border-[#C6A04A]/50 text-sm font-semibold rounded-sm transition-colors cursor-pointer"
                >
                  {lang === 'hi' ? 'परामर्श हेतु अनुरोध करें' : 'Request Consultation'}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/practice-areas')}
                  className="px-6 py-3 bg-white hover:bg-[#F8F6F0] text-[#111111] border border-[#DFD8C8] text-sm font-semibold rounded-sm transition-colors cursor-pointer"
                >
                  {lang === 'hi' ? 'कार्य क्षेत्र देखें' : 'View Practice Areas'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
