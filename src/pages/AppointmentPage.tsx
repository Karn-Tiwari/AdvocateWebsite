import React, { useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { PRACTICE_AREAS } from '../data/advocateData';
import { useApp } from '../context/AppContext';

export const AppointmentPage: React.FC = () => {
  const { lang, addAppointment, contactInfo, navigate } = useApp();

  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [caseType, setCaseType] = useState(PRACTICE_AREAS[0].title.en);
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [emailedChamber, setEmailedChamber] = useState(false);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName =
        lang === 'hi'
          ? 'कृपया अपना पूरा नाम दर्ज करें।'
          : 'Please enter your full name.';
    }
    const cleanMobile = mobile.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
      nextErrors.mobile =
        lang === 'hi'
          ? 'कृपया वैध 10-अंकीय भारतीय मोबाइल नंबर दर्ज करें।'
          : 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (!caseType) {
      nextErrors.caseType =
        lang === 'hi'
          ? 'कृपया प्रकरण का प्रकार चुनें।'
          : 'Please select a case type.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message =
        lang === 'hi'
          ? 'कृपया संक्षिप्त विवरण (कम से कम 10 अक्षर) लिखें।'
          : 'Please enter a brief description (at least 10 characters).';
    }
    if (!consent) {
      nextErrors.consent =
        lang === 'hi'
          ? 'आगे बढ़ने के लिए गोपनीयता एवं अस्वीकरण सहमति आवश्यक है।'
          : 'Privacy and disclaimer consent is required to submit.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    const cleanMobile = mobile.replace(/\D/g, '');
    const saved = addAppointment({
      fullName: fullName.trim(),
      mobile: cleanMobile,
      caseType,
      message: message.trim(),
      consentAccepted: consent,
    });

    let delivered = false;
    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(contactInfo.email)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: fullName.trim(),
            phone: `+91${cleanMobile}`,
            case_type: caseType,
            message: message.trim(),
            reference: saved.id,
            _subject: `Consultation request — ${fullName.trim()} (${saved.id})`,
            _template: 'table',
            _captcha: 'false',
          }),
        }
      );
      const payload = (await response.json().catch(() => null)) as
        | { success?: string | boolean }
        | null;
      delivered =
        response.ok &&
        (payload?.success === true || payload?.success === 'true');
    } catch {
      delivered = false;
    }

    setEmailedChamber(delivered);
    setSubmitting(false);
    setSubmittedRef(saved.id);
  };

  const whatsappPrefill = encodeURIComponent(
    lang === 'hi'
      ? `नमस्ते अधिवक्ता भीमसेन तिवारी जी,\nनाम: ${fullName || '—'}\nमोबाइल: ${mobile || '—'}\nमामला: ${caseType}\nविवरण: ${message || 'परामर्श अनुरोध'}`
      : `Hello Advocate Bheemsen Tiwari,\nName: ${fullName || '—'}\nMobile: ${mobile || '—'}\nCase Type: ${caseType}\nBrief Note: ${message || 'Consultation Request'}`
  );

  return (
    <div className="bg-[#F8F6F0] min-h-screen">
      <section className="bg-[#111111] text-white py-14 sm:py-18 border-b border-[#C6A04A]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A04A]">
            {lang === 'hi' ? 'परामर्श समय अनुरोध' : 'CONSULTATION REQUEST'}
          </p>
          <h1 className="font-serif-legal text-4xl sm:text-5xl font-semibold mt-2">
            {lang === 'hi' ? 'अपॉइंटमेंट अनुरोध फ़ॉर्म' : 'Request an Appointment'}
          </h1>
          <p className="text-sm sm:text-base text-[#B9B3A5] mt-3 max-w-2xl">
            {lang === 'hi'
              ? 'कृपया नीचे दिया गया फ़ॉर्म भरें। अनुरोध प्राप्त होने पर कार्यालय समय में संपर्क कर समय की पुष्टि की जाएगी।'
              : 'Submit your consultation request below. Our office will review and confirm availability during working hours.'}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Column */}
          <div className="lg:col-span-7 bg-white border border-[#E6E1D6] rounded-sm p-6 sm:p-8">
            {submittedRef ? (
              <div className="space-y-6 py-4 animate-fade-up">
                <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700" />
                </div>
                <div className="space-y-2">
                  <h2 className="font-serif-legal text-3xl font-semibold text-[#111111]">
                    {lang === 'hi'
                      ? 'परामर्श अनुरोध प्राप्त हो गया है'
                      : 'Consultation Request Received'}
                  </h2>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#C6A04A] font-semibold">
                    Ref ID: {submittedRef}
                  </p>
                </div>

                <div className="p-4 bg-[#F8F6F0] border-l-4 border-[#C6A04A] text-sm text-[#252525] leading-relaxed space-y-2">
                  <p>
                    {emailedChamber
                      ? lang === 'hi'
                        ? `यह अनुरोध चेंबर के ईमेल ${contactInfo.email} पर भेज दिया गया है। कार्यालय समय में पुष्टि की जाएगी।`
                        : `This request has been emailed to the chamber at ${contactInfo.email}. The office will confirm during working hours.`
                      : lang === 'hi'
                        ? 'यह अनुरोध अभी चेंबर के ईमेल तक नहीं पहुँच सका। कृपया नीचे दिए व्हाट्सएप बटन से यही विवरण भेजें, ताकि कार्यालय को संदेश मिल जाए।'
                        : 'This request could not be delivered to the chamber email. Please send the same details on WhatsApp so the office receives them.'}
                  </p>
                  <p>
                    {lang === 'hi'
                      ? 'महत्वपूर्ण सूचना: केवल इस फ़ॉर्म को जमा करने से अपॉइंटमेंट स्वतः सुनिश्चित नहीं होता है और न ही अधिवक्ता-मुवक्किल संबंध स्थापित होता है। चेंबर द्वारा समय की पुष्टि किए जाने के बाद ही परामर्श तय माना जाएगा।'
                      : 'Important Notice: Submitting this request does not automatically confirm an appointment or establish an advocate-client relationship. Your consultation is confirmed only after acknowledgement by the chamber.'}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={`https://wa.me/91${contactInfo.whatsapp}?text=${whatsappPrefill}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#111111] text-[#C6A04A] text-sm font-semibold rounded-sm hover:bg-[#252525] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>
                      {lang === 'hi'
                        ? 'व्हाट्सएप पर भी विवरण भेजें'
                        : 'Send Details via WhatsApp'}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setEmailedChamber(false);
                      setFullName('');
                      setMobile('');
                      setMessage('');
                      setConsent(false);
                    }}
                    className="px-5 py-3 border border-[#DFD8C8] text-sm font-semibold text-[#111111] rounded-sm hover:bg-[#F8F6F0] cursor-pointer"
                  >
                    {lang === 'hi' ? 'नया अनुरोध भेजें' : 'Submit Another Request'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="apt-name"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#404040] mb-1.5"
                  >
                    {lang === 'hi' ? 'पूरा नाम *' : 'Full Name *'}
                  </label>
                  <input
                    id="apt-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={
                      lang === 'hi' ? 'अपना पूरा नाम लिखें' : 'Enter your full name'
                    }
                    className="w-full px-4 py-3 bg-[#F8F6F0] border border-[#DFD8C8] focus:border-[#C6A04A] focus:outline-none rounded-sm text-sm text-[#111111]"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red-700 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="apt-mobile"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#404040] mb-1.5"
                    >
                      {lang === 'hi' ? 'मोबाइल नंबर *' : 'Mobile Number *'}
                    </label>
                    <input
                      id="apt-mobile"
                      type="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full px-4 py-3 bg-[#F8F6F0] border border-[#DFD8C8] focus:border-[#C6A04A] focus:outline-none rounded-sm text-sm text-[#111111]"
                    />
                    {errors.mobile && (
                      <p className="text-xs text-red-700 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.mobile}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="apt-case"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#404040] mb-1.5"
                    >
                      {lang === 'hi' ? 'प्रकरण का प्रकार *' : 'Case Type *'}
                    </label>
                    <select
                      id="apt-case"
                      value={caseType}
                      onChange={(e) => setCaseType(e.target.value)}
                      className="w-full px-4 py-3 bg-[#F8F6F0] border border-[#DFD8C8] focus:border-[#C6A04A] focus:outline-none rounded-sm text-sm text-[#111111]"
                    >
                      {PRACTICE_AREAS.map((area) => (
                        <option key={area.id} value={area.title.en}>
                          {area.title[lang]}
                        </option>
                      ))}
                    </select>
                    {errors.caseType && (
                      <p className="text-xs text-red-700 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.caseType}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="apt-message"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#404040] mb-1.5"
                  >
                    {lang === 'hi'
                      ? 'प्रकरण का संक्षिप्त विवरण *'
                      : 'Brief Message / Inquiry *'}
                  </label>
                  <textarea
                    id="apt-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      lang === 'hi'
                        ? 'कृपया केवल सामान्य जानकारी लिखें (गोपनीय दस्तावेज़ संख्या या संवेदनशील तथ्य साझा न करें)...'
                        : 'Share a brief overview of your query (avoid sharing highly confidential details prior to consultation)...'
                    }
                    className="w-full px-4 py-3 bg-[#F8F6F0] border border-[#DFD8C8] focus:border-[#C6A04A] focus:outline-none rounded-sm text-sm text-[#111111]"
                  />
                  {errors.message && (
                    <p className="text-xs text-red-700 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-1 w-4 h-4 accent-[#111111]"
                    />
                    <span className="text-xs text-[#4A4843] leading-relaxed">
                      {lang === 'hi' ? (
                        <>
                          मैं{' '}
                          <a
                            href="/privacy-policy"
                            onClick={(e) => {
                              e.preventDefault();
                              navigate('/privacy-policy');
                            }}
                            className="underline text-[#111111] font-medium"
                          >
                            गोपनीयता नीति
                          </a>{' '}
                          एवं{' '}
                          <a
                            href="/legal-disclaimer"
                            onClick={(e) => {
                              e.preventDefault();
                              navigate('/legal-disclaimer');
                            }}
                            className="underline text-[#111111] font-medium"
                          >
                            विधिक अस्वीकरण
                          </a>{' '}
                          से सहमत हूँ तथा समझता/समझती हूँ कि इस अनुरोध को भेजने से अपॉइंटमेंट की पुष्टि या अधिवक्ता-मुवक्किल संबंध स्थापित नहीं होता।
                        </>
                      ) : (
                        <>
                          I agree to the{' '}
                          <a
                            href="/privacy-policy"
                            onClick={(e) => {
                              e.preventDefault();
                              navigate('/privacy-policy');
                            }}
                            className="underline text-[#111111] font-medium"
                          >
                            Privacy Policy
                          </a>{' '}
                          and{' '}
                          <a
                            href="/legal-disclaimer"
                            onClick={(e) => {
                              e.preventDefault();
                              navigate('/legal-disclaimer');
                            }}
                            className="underline text-[#111111] font-medium"
                          >
                            Legal Disclaimer
                          </a>
                          , and understand that submitting this form does not confirm an appointment or create an advocate-client relationship.
                        </>
                      )}
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="text-xs text-red-700 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.consent}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#111111] hover:bg-[#252525] disabled:opacity-60 text-[#C6A04A] border border-[#C6A04A]/50 text-sm font-semibold rounded-sm transition-colors cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>{lang === 'hi' ? 'भेजा जा रहा है...' : 'Submitting...'}</span>
                      </>
                    ) : (
                      <>
                        <Calendar className="w-4 h-4" />
                        <span>
                          {lang === 'hi' ? 'परामर्श अनुरोध भेजें' : 'Submit Appointment Request'}
                        </span>
                      </>
                    )}
                  </button>

                  <a
                    href={`https://wa.me/91${contactInfo.whatsapp}?text=${whatsappPrefill}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-[#DFD8C8] hover:border-[#C6A04A] text-[#111111] text-sm font-semibold rounded-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C6A04A]" />
                    <span>{lang === 'hi' ? 'व्हाट्सएप विकल्प' : 'WhatsApp Alternative'}</span>
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Side Guidance Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-[#111111] text-white p-6 sm:p-7 rounded-sm border border-[#C6A04A]/30 space-y-4">
              <h2 className="font-serif-legal text-2xl font-semibold text-[#C6A04A]">
                {lang === 'hi' ? 'चेंबर परामर्श जानकारी' : 'Chamber Consultation Info'}
              </h2>
              <div className="space-y-3 text-sm text-[#CEC9BC]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C6A04A] shrink-0 mt-1" />
                  <span>
                    {contactInfo.chamber[lang]}, {contactInfo.office[lang]},{' '}
                    {contactInfo.location[lang]}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#C6A04A] shrink-0 mt-1" />
                  <span>{contactInfo.timings[lang]}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#C6A04A] shrink-0 mt-1" />
                  <a
                    href={`tel:+91${contactInfo.mobile}`}
                    className="hover:text-[#C6A04A] transition-colors"
                  >
                    +91 {contactInfo.mobile}
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#E6E1D6] p-6 rounded-sm space-y-3">
              <h3 className="font-serif-legal text-xl font-semibold text-[#111111]">
                {lang === 'hi'
                  ? 'परामर्श हेतु क्या साथ लाएं?'
                  : 'Checklist for Your Visit'}
              </h3>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#4A4843]">
                <li>
                  {lang === 'hi'
                    ? 'प्रकरण से जुड़े समस्त कागजात की स्पष्ट छायाप्रति'
                    : 'Legible photocopies of FIR, summons, deeds, or notices'}
                </li>
                <li>
                  {lang === 'hi'
                    ? 'घटनाक्रम की तिथिवार संक्षिप्त सूची'
                    : 'Brief chronological timeline of events'}
                </li>
                <li>
                  {lang === 'hi'
                    ? 'वैध सरकारी पहचान पत्र'
                    : 'Valid government-issued identity proof'}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
