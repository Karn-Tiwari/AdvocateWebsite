import React from 'react';
import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const MobileQuickBar: React.FC = () => {
  const { lang, navigate, contactInfo } = useApp();

  const whatsappText = encodeURIComponent(
    lang === 'hi'
      ? 'नमस्ते अधिवक्ता भीमसेन तिवारी जी, मुझे विधिक परामर्श के संबंध में जानकारी चाहिए।'
      : 'Hello Advocate Bheemsen Tiwari, I would like to request a legal consultation.'
  );

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#111111] border-t border-[#C6A04A]/40 px-3 py-2 grid grid-cols-3 gap-2 shadow-[0_-4px_20px_rgba(0,0,0,0.25)] no-print">
      <a
        href={`tel:+91${contactInfo.mobile}`}
        className="flex items-center justify-center gap-1.5 py-2 rounded-sm bg-white/5 text-white text-xs font-medium active:bg-white/15"
      >
        <Phone className="w-3.5 h-3.5 text-[#C6A04A]" />
        <span>{lang === 'hi' ? 'कॉल' : 'Call'}</span>
      </a>
      <a
        href={`https://wa.me/91${contactInfo.whatsapp}?text=${whatsappText}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-1.5 py-2 rounded-sm bg-white/5 text-white text-xs font-medium active:bg-white/15"
      >
        <MessageCircle className="w-3.5 h-3.5 text-[#C6A04A]" />
        <span>{lang === 'hi' ? 'व्हाट्सएप' : 'WhatsApp'}</span>
      </a>
      <button
        type="button"
        onClick={() => navigate('/appointment')}
        className="flex items-center justify-center gap-1.5 py-2 rounded-sm bg-[#C6A04A] text-[#111111] text-xs font-semibold cursor-pointer"
      >
        <Calendar className="w-3.5 h-3.5" />
        <span>{lang === 'hi' ? 'परामर्श' : 'Consult'}</span>
      </button>
    </div>
  );
};
