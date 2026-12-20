import React from 'react';
import { ArrowLeft, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface CompliancePageProps {
  type: 'privacy' | 'disclaimer' | 'conduct';
}

export const CompliancePage: React.FC<CompliancePageProps> = ({ type }) => {
  const { lang, navigate, contactInfo } = useApp();

  const titles = {
    privacy: {
      en: 'Privacy Policy',
      hi: 'गोपनीयता नीति',
    },
    disclaimer: {
      en: 'Legal Disclaimer',
      hi: 'विधिक अस्वीकरण',
    },
    conduct: {
      en: 'Professional Conduct Disclaimer',
      hi: 'व्यावसायिक आचरण अस्वीकरण',
    },
  }[type];

  return (
    <div className="bg-[#F8F6F0] min-h-screen">
      <section className="bg-[#111111] text-white py-12 sm:py-16 border-b border-[#C6A04A]/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C6A04A] hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{lang === 'hi' ? 'मुख्य पृष्ठ पर लौटें' : 'Back to Home'}</span>
          </button>
          <div className="flex items-center gap-2.5 text-[#C6A04A] pt-2">
            <Shield className="w-5 h-5" />
            <span className="text-xs uppercase tracking-[0.18em] font-semibold">
              {lang === 'hi' ? 'विधिक अनुपालन दस्तावेज़' : 'COMPLIANCE & POLICY'}
            </span>
          </div>
          <h1 className="font-serif-legal text-3xl sm:text-5xl font-semibold">
            {titles[lang]}
          </h1>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white border border-[#E6E1D6] rounded-sm p-6 sm:p-10 space-y-6 text-sm sm:text-base text-[#353430] leading-relaxed">
          {type === 'privacy' && (
            <>
              <p>
                {lang === 'hi'
                  ? `यह गोपनीयता नीति ${contactInfo.name.hi} (पंजीयन संख्या ${contactInfo.enrollmentNumber}, चेंबर ${contactInfo.chamber.hi}, ${contactInfo.office.hi}) की सूचनात्मक वेबसाइट पर लागू होती है।`
                  : `This Privacy Policy governs the informational website of ${contactInfo.name.en} (Enrollment No. ${contactInfo.enrollmentNumber}, ${contactInfo.chamber.en}, ${contactInfo.office.en}).`}
              </p>
              <h2 className="font-serif-legal text-2xl font-semibold text-[#111111]">
                {lang === 'hi' ? '1. एकत्र की जाने वाली जानकारी' : '1. Information Collected'}
              </h2>
              <p>
                {lang === 'hi'
                  ? 'जब आप अपॉइंटमेंट अनुरोध फ़ॉर्म भरते हैं, तो केवल आपका नाम, मोबाइल नंबर, प्रकरण का प्रकार एवं संक्षिप्त संदेश दर्ज किया जाता है ताकि कार्यालय द्वारा परामर्श हेतु संपर्क किया जा सके।'
                  : 'When you voluntarily submit the Appointment Request form, only your full name, mobile number, case category, and brief inquiry note are collected solely for responding to your consultation request.'}
              </p>
              <h2 className="font-serif-legal text-2xl font-semibold text-[#111111]">
                {lang === 'hi' ? '2. गोपनीयता एवं डेटा सुरक्षा' : '2. Confidentiality & Data Handling'}
              </h2>
              <p>
                {lang === 'hi'
                  ? 'कृपया ऑनलाइन फ़ॉर्म में अत्यंत संवेदनशील या गोपनीय दस्तावेज़ साझा न करें। इस वेबसाइट द्वारा प्राप्त जानकारी किसी तृतीय पक्ष को बेची या व्यावसायिक रूप से साझा नहीं की जाती है।'
                  : 'Visitors are advised not to transmit sensitive or privileged case documents via public web forms prior to a formal conflict check and in-chamber consultation. Submitted details are never sold or shared for commercial marketing.'}
              </p>
              <h2 className="font-serif-legal text-2xl font-semibold text-[#111111]">
                {lang === 'hi' ? '3. संपर्क अधिकार' : '3. Contact & Corrections'}
              </h2>
              <p>
                {lang === 'hi'
                  ? `डेटा हटाने या सुधार के अनुरोध हेतु आप ${contactInfo.email} पर ईमेल कर सकते हैं।`
                  : `For correction or deletion of any submitted inquiry data, please write to ${contactInfo.email}.`}
              </p>
            </>
          )}

          {type === 'disclaimer' && (
            <>
              <h2 className="font-serif-legal text-2xl font-semibold text-[#111111]">
                {lang === 'hi' ? 'केवल सामान्य जानकारी हेतु' : 'Informational Purpose Only'}
              </h2>
              <p>
                {lang === 'hi'
                  ? 'इस वेबसाइट पर उपलब्ध समस्त सामग्री—जिसमें कार्य क्षेत्रों का विवरण एवं विधिक जागरूकता लेख शामिल हैं—केवल सामान्य सार्वजनिक जानकारी के लिए है। इसे किसी भी प्रकार से औपचारिक विधिक सलाह नहीं माना जाना चाहिए।'
                  : 'All materials published on this website—including practice area summaries and legal awareness articles—are intended solely for general informational purposes and do not constitute formal legal advice.'}
              </p>
              <h2 className="font-serif-legal text-2xl font-semibold text-[#111111]">
                {lang === 'hi' ? 'कोई गारंटी या आश्वासन नहीं' : 'No Guarantee of Outcomes'}
              </h2>
              <p>
                {lang === 'hi'
                  ? 'न्यायालयीन मामलों के परिणाम तथ्यों, साक्ष्यों और माननीय न्यायालय के न्यायिक विवेक पर निर्भर करते हैं। किसी भी प्रकरण में किसी विशेष परिणाम की कोई गारंटी नहीं दी जाती है।'
                  : 'Legal outcomes depend strictly upon specific facts, admissible evidence, statutory provisions, and judicial discretion. Nothing on this website promises or guarantees any result.'}
              </p>
              <h2 className="font-serif-legal text-2xl font-semibold text-[#111111]">
                {lang === 'hi'
                  ? 'अधिवक्ता-मुवक्किल संबंध का न बनना'
                  : 'No Advocate-Client Relationship'}
              </h2>
              <p>
                {lang === 'hi'
                  ? 'वेबसाइट को देखने, ईमेल/व्हाट्सएप भेजने या अपॉइंटमेंट अनुरोध दर्ज करने मात्र से अधिवक्ता-मुवक्किल संबंध स्थापित नहीं होता।'
                  : 'Viewing this website, sending a message, or submitting an appointment request does not create an advocate-client relationship unless formally confirmed and accepted by the Advocate.'}
              </p>
            </>
          )}

          {type === 'conduct' && (
            <>
              <h2 className="font-serif-legal text-2xl font-semibold text-[#111111]">
                {lang === 'hi'
                  ? 'भारतीय बार काउंसिल नियम 36 अनुपालन'
                  : 'Compliance with Bar Council of India Rule 36'}
              </h2>
              <p>
                {lang === 'hi'
                  ? 'अधिवक्ता अधिनियम, 1961 के अंतर्गत भारतीय बार काउंसिल द्वारा निर्धारित व्यावसायिक आचरण एवं शिष्टाचार के नियमों (नियम 36) के अनुसार, अधिवक्ताओं द्वारा प्रत्यक्ष या परोक्ष रूप से विज्ञापन करना अथवा कार्य मांगना निषिद्ध है।'
                  : 'In strict accordance with Rule 36 of the Bar Council of India Rules framed under the Advocates Act, 1961, advocates in India are prohibited from soliciting work or advertising directly or indirectly.'}
              </p>
              <p>
                {lang === 'hi'
                  ? `यह वेबसाइट केवल अधिवक्ता भीमसेन तिवारी (पंजीयन संख्या ${contactInfo.enrollmentNumber}) के बारे में तथ्यात्मक एवं सत्यापित संपर्क विवरण प्रदान करने के उद्देश्य से संचालित है।`
                  : `This website publishes strictly factual, verifiable professional details concerning Advocate Bheemsen Tiwari (Enrollment No. ${contactInfo.enrollmentNumber}) solely for visitors seeking informational contact details of their own volition.`}
              </p>
              <p className="text-xs text-[#6B675E] pt-2 border-t border-[#F0ECE2]">
                {lang === 'hi'
                  ? 'नोट: वेबसाइट की संपूर्ण सामग्री अधिवक्ता की अंतिम समीक्षा एवं अनुमोदन के अधीन है।'
                  : 'Note: All published content remains subject to review and formal approval by Advocate Bheemsen Tiwari.'}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
