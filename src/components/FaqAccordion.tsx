import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FaqItem, Language } from '../types/legal';

interface FaqAccordionProps {
  items: FaqItem[];
  lang: Language;
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ items, lang }) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#E6E1D6] border border-[#E6E1D6] bg-white rounded-sm">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="transition-colors">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full px-5 sm:px-6 py-5 text-left flex items-start justify-between gap-4 hover:bg-[#F8F6F0]/60 transition-colors cursor-pointer"
            >
              <div className="space-y-1">
                <span className="inline-block text-[10px] uppercase tracking-[0.16em] text-[#C6A04A] font-semibold">
                  {item.category[lang]}
                </span>
                <h3 className="font-serif-legal text-lg sm:text-xl font-semibold text-[#111111] leading-snug">
                  {item.question[lang]}
                </h3>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-[#C6A04A] shrink-0 mt-1.5 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-[15px] text-[#404040] leading-relaxed border-t border-[#F3EFE6] bg-[#FCFBF8] animate-fade-up">
                {item.answer[lang]}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
