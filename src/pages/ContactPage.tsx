import React from 'react';
import { Calendar, Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ContactPage: React.FC = () => {
  const { lang, navigate, contactInfo } = useApp();

  const whatsappText = encodeURIComponent(
    lang === 'hi'
      ? 'नमस्ते अधिवक्ता भीमसेन तिवारी जी, मुझे विधिक परामर्श के संबंध में संपर्क करना है।'
      : 'Hello Advocate Bheemsen Tiwari, I would like to connect regarding a legal consultation.'
  );

  return (
    <div className="bg-[#F8F6F0] min-h-screen">
      <section className="bg-[#111111] text-white py-14 sm:py-18 border-b border-[#C6A04A]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A04A]">
            {lang === 'hi' ? 'संपर्क एवं स्थान' : 'CHAMBER CONTACT'}
          </p>
          <h1 className="font-serif-legal text-4xl sm:text-5xl font-semibold mt-2">
            {lang === 'hi' ? 'चेंबर संपर्क विवरण' : 'Contact & Chamber Location'}
          </h1>
          <p className="text-sm sm:text-base text-[#B9B3A5] mt-3 max-w-2xl">
            {lang === 'hi'
              ? 'अयोध्या जिला न्यायालय परिसर में स्थित चेंबर से सीधे संपर्क करें।'
              : 'Direct chamber contact details at District & Sessions Court, Ayodhya, Uttar Pradesh.'}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Call */}
            <a
              href={`tel:+91${contactInfo.mobile}`}
              className="block bg-white border border-[#E6E1D6] hover:border-[#C6A04A] p-5 rounded-sm transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#111111] rounded-sm flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#C6A04A]" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.15em] text-[#6B675E] font-semibold">
                    {lang === 'hi' ? 'मोबाइल नंबर (कॉल करें)' : 'Mobile Number (Tap to Call)'}
                  </p>
                  <p className="font-serif-legal text-2xl font-semibold text-[#111111] mt-0.5">
                    +91 {contactInfo.mobile}
                  </p>
                </div>
              </div>
            </a>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/91${contactInfo.whatsapp}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white border border-[#E6E1D6] hover:border-[#C6A04A] p-5 rounded-sm transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#111111] rounded-sm flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5 text-[#C6A04A]" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.15em] text-[#6B675E] font-semibold">
                    {lang === 'hi' ? 'व्हाट्सएप (संदेश भेजें)' : 'WhatsApp (Direct Chat)'}
                  </p>
                  <p className="font-serif-legal text-2xl font-semibold text-[#111111] mt-0.5">
                    +91 {contactInfo.whatsapp}
                  </p>
                </div>
              </div>
            </a>

            {/* Email */}
            <a
              href={`mailto:${contactInfo.email}`}
              className="block bg-white border border-[#E6E1D6] hover:border-[#C6A04A] p-5 rounded-sm transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#111111] rounded-sm flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#C6A04A]" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.15em] text-[#6B675E] font-semibold">
                    {lang === 'hi' ? 'ईमेल पता' : 'Email Address'}
                  </p>
                  <p className="text-base sm:text-lg font-semibold text-[#111111] mt-1 break-all">
                    {contactInfo.email}
                  </p>
                </div>
              </div>
            </a>

            {/* Chamber & Timings */}
            <div className="bg-white border border-[#E6E1D6] p-5 rounded-sm space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#111111] rounded-sm flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#C6A04A]" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.15em] text-[#6B675E] font-semibold">
                    {lang === 'hi' ? 'चेंबर पता' : 'Chamber Address'}
                  </p>
                  <p className="text-sm font-semibold text-[#111111] mt-1">
                    {contactInfo.chamber[lang]}, {contactInfo.office[lang]}
                  </p>
                  <p className="text-sm text-[#5A5852]">
                    {contactInfo.court[lang]} • {contactInfo.location[lang]}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-3 border-t border-[#F0ECE2]">
                <div className="w-10 h-10 bg-[#111111] rounded-sm flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-[#C6A04A]" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.15em] text-[#6B675E] font-semibold">
                    {lang === 'hi' ? 'कार्यालय समय' : 'Office Timings'}
                  </p>
                  <p className="text-sm font-semibold text-[#111111] mt-1">
                    {contactInfo.timings[lang]}
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/appointment')}
              className="w-full py-3.5 bg-[#111111] hover:bg-[#252525] text-[#C6A04A] border border-[#C6A04A]/50 text-sm font-semibold rounded-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>
                {lang === 'hi'
                  ? 'ऑनलाइन परामर्श अनुरोध भेजें'
                  : 'Submit Online Consultation Request'}
              </span>
            </button>
          </div>

          {/* Google Maps Column */}
          <div className="lg:col-span-7 bg-white border border-[#E6E1D6] rounded-sm p-4 sm:p-6 flex flex-col justify-between space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-serif-legal text-2xl font-semibold text-[#111111]">
                  {lang === 'hi'
                    ? 'अयोध्या जिला न्यायालय मानचित्र'
                    : 'District & Sessions Court, Ayodhya'}
                </h2>
                <p className="text-xs text-[#5A5852]">
                  {contactInfo.chamber[lang]} • {contactInfo.location[lang]}
                </p>
              </div>
              <a
                href={contactInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#C6A04A] hover:bg-[#b5903e] text-[#111111] text-xs font-semibold rounded-sm transition-colors shrink-0"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>
                  {lang === 'hi' ? 'Google Maps में खोलें' : 'Open Exact Pin in Google Maps'}
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="w-full h-[380px] sm:h-[460px] rounded-sm overflow-hidden border border-[#E6E1D6] bg-[#EAE5D9]">
              <iframe
                title="District and Sessions Court Ayodhya Map"
                src="https://www.google.com/maps?q=District+and+Sessions+Court+Ayodhya+Uttar+Pradesh&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <p className="text-xs text-[#6B675E]">
              {lang === 'hi'
                ? 'सटीक चेंबर लोकेशन (शेड संख्या 6) के लिए ऊपर दिए गए "Google Maps में खोलें" बटन का उपयोग करें।'
                : 'For the exact pinned location of Chamber Shed Number 6, click "Open Exact Pin in Google Maps" above.'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
