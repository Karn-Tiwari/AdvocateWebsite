import React from 'react';
import { Scale } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const BciNoticeModal: React.FC = () => {
  const { bciAccepted, acceptBciNotice, lang, setLang } = useApp();

  if (bciAccepted) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bci-modal-title"
    >
      <div className="max-w-xl w-full bg-[#FFFFFF] border border-[#C6A04A]/40 shadow-2xl rounded-sm overflow-hidden animate-fade-up">
        <div className="bg-[#111111] px-6 py-4 flex items-center justify-between border-b border-[#C6A04A]/30">
          <div className="flex items-center gap-2.5 text-[#C6A04A]">
            <Scale className="w-5 h-5" />
            <span className="text-xs font-semibold tracking-[0.18em] uppercase">
              {lang === 'hi'
                ? 'बार काउंसिल ऑफ इंडिया अनुपालन'
                : 'Bar Council of India Notice'}
            </span>
          </div>
          <div className="flex items-center gap-1 bg-white/10 rounded-sm p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2 py-1 rounded-sm transition-colors ${
                lang === 'en'
                  ? 'bg-[#C6A04A] text-[#111111] font-semibold'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('hi')}
              className={`px-2 py-1 rounded-sm transition-colors ${
                lang === 'hi'
                  ? 'bg-[#C6A04A] text-[#111111] font-semibold'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              हिन्दी
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-7 space-y-4">
          <h2
            id="bci-modal-title"
            className="font-serif-legal text-2xl font-semibold text-[#111111]"
          >
            {lang === 'hi'
              ? 'विधिक सूचना एवं अस्वीकरण (नियम 36)'
              : 'Disclaimer & Confirmation (Rule 36)'}
          </h2>

          {lang === 'hi' ? (
            <div className="text-sm text-[#252525] space-y-3 leading-relaxed">
              <p>
                भारतीय बार काउंसिल के नियमों के अनुसार अधिवक्ताओं को कार्य का विज्ञापन या प्रचार करने की अनुमति नहीं है।
                आगे बढ़कर आप यह स्वीकार करते हैं कि:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-[#404040]">
                <li>
                  आप अधिवक्ता भीमसेन तिवारी (पंजीयन संख्या UP11479/2023) के बारे में अपनी स्वेच्छा से केवल सामान्य एवं सूचनात्मक जानकारी प्राप्त कर रहे हैं।
                </li>
                <li>
                  इस वेबसाइट पर कोई विज्ञापन, कार्य का आग्रह या किसी विधिक परिणाम की गारंटी नहीं है।
                </li>
                <li>
                  वेबसाइट के अवलोकन अथवा परामर्श अनुरोध भेजने से अधिवक्ता-मुवक्किल संबंध स्वतः स्थापित नहीं होता।
                </li>
              </ul>
            </div>
          ) : (
            <div className="text-sm text-[#252525] space-y-3 leading-relaxed">
              <p>
                Under the rules of the Bar Council of India, advocates are not permitted to solicit work or advertise. By proceeding, the user acknowledges that:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-[#404040]">
                <li>
                  There has been no advertisement, personal communication, solicitation, or inducement of any sort from Advocate Bheemsen Tiwari (Enrollment No. UP11479/2023).
                </li>
                <li>
                  You are accessing this website solely for factual, informational purposes of your own accord.
                </li>
                <li>
                  Information provided herein does not constitute legal advice and does not create an advocate-client relationship.
                </li>
              </ul>
            </div>
          )}

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#E6E1D6]">
            <span className="text-xs text-[#6B675E]">
              {lang === 'hi'
                ? 'जिला एवं सत्र न्यायालय, अयोध्या • शेड संख्या 6'
                : 'District & Sessions Court, Ayodhya • Shed No. 6'}
            </span>
            <button
              type="button"
              onClick={acceptBciNotice}
              className="w-full sm:w-auto px-6 py-2.5 bg-[#111111] hover:bg-[#252525] text-[#C6A04A] border border-[#C6A04A]/60 text-sm font-semibold tracking-wide rounded-sm transition-colors cursor-pointer"
            >
              {lang === 'hi'
                ? 'मैं सहमत हूँ और आगे बढ़ें'
                : 'I Agree & Proceed'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
