import React from 'react';
import { ArrowLeft, Scale } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const NotFoundPage: React.FC = () => {
  const { lang, navigate } = useApp();

  return (
    <div className="bg-[#F8F6F0] min-h-[72vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full bg-white border border-[#E6E1D6] p-8 sm:p-10 text-center rounded-sm space-y-5 shadow-sm">
        <div className="w-14 h-14 bg-[#111111] rounded-sm flex items-center justify-center mx-auto">
          <Scale className="w-7 h-7 text-[#C6A04A]" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A04A]">
          404 • {lang === 'hi' ? 'पृष्ठ उपलब्ध नहीं' : 'PAGE NOT FOUND'}
        </p>
        <h1 className="font-serif-legal text-3xl sm:text-4xl font-semibold text-[#111111]">
          {lang === 'hi'
            ? 'यह पृष्ठ उपलब्ध नहीं है'
            : 'The requested page could not be found'}
        </h1>
        <p className="text-sm text-[#5A5852] leading-relaxed">
          {lang === 'hi'
            ? 'संभवतः यह लिंक बदल गया है या गलत टाइप किया गया है। कृपया मुख्य पृष्ठ पर वापस जाएं।'
            : 'The URL may have been moved or typed incorrectly. Please return to the homepage or contact the chamber.'}
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111111] text-[#C6A04A] text-sm font-semibold rounded-sm cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'hi' ? 'मुख्य पृष्ठ' : 'Return Home'}</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="px-5 py-2.5 border border-[#DFD8C8] text-[#111111] text-sm font-semibold rounded-sm hover:bg-[#F8F6F0] cursor-pointer"
          >
            {lang === 'hi' ? 'संपर्क करें' : 'Contact Chamber'}
          </button>
        </div>
      </div>
    </div>
  );
};
