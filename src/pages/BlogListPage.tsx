import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Calendar, Info, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const BlogListPage: React.FC = () => {
  const { lang, navigate, articles } = useApp();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const publishedArticles = useMemo(
    () => articles.filter((a) => a.status === 'published'),
    [articles]
  );

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    publishedArticles.forEach((a) => {
      map.set(a.category.en, a.category[lang]);
    });
    return Array.from(map.entries());
  }, [publishedArticles, lang]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return publishedArticles.filter((a) => {
      const catMatch =
        selectedCategory === 'ALL' || a.category.en === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        a.title[lang].toLowerCase().includes(q) ||
        a.excerpt[lang].toLowerCase().includes(q) ||
        a.category[lang].toLowerCase().includes(q)
      );
    });
  }, [publishedArticles, selectedCategory, search, lang]);

  return (
    <div className="bg-[#F8F6F0] min-h-screen">
      {/* Banner */}
      <section className="bg-[#111111] text-white py-14 sm:py-18 border-b border-[#C6A04A]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A04A]">
            {lang === 'hi' ? 'विधिक ज्ञान एवं जागरूकता' : 'LEGAL AWARENESS'}
          </p>
          <h1 className="font-serif-legal text-4xl sm:text-5xl font-semibold mt-2">
            {lang === 'hi' ? 'विधिक जागरूकता लेख' : 'Legal Awareness Blog'}
          </h1>
          <p className="text-sm sm:text-base text-[#B9B3A5] mt-3 max-w-3xl">
            {lang === 'hi'
              ? 'नागरिकों के लिए सामान्य विधिक प्रक्रियाओं और दस्तावेज़ों से संबंधित सूचनात्मक लेख।'
              : 'Informational articles explaining general court procedures and legal documentation in Hindi and English.'}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
        {/* Draft Notice */}
        <div className="bg-white border-l-4 border-[#C6A04A] border-y border-r border-[#E6E1D6] p-4 rounded-sm flex items-start gap-3">
          <Info className="w-5 h-5 text-[#C6A04A] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#404040]">
            {lang === 'hi'
              ? 'नोट: "प्रारूप" के रूप में चिह्नित लेख सामान्य जानकारी हेतु नमूना लेख हैं और अधिवक्ता के अंतिम अनुमोदन के अधीन हैं। ये किसी विशिष्ट मामले के लिए विधिक सलाह नहीं हैं।'
              : 'Note: Articles marked "Draft" are sample informational articles pending final review and approval by the Advocate. They do not constitute legal advice.'}
          </p>
        </div>

        {/* Search & Category Filter */}
        <div className="bg-white border border-[#E6E1D6] p-4 sm:p-5 rounded-sm flex flex-col md:flex-row gap-4 md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#888378] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                lang === 'hi' ? 'लेख खोजें...' : 'Search legal awareness articles...'
              }
              aria-label={lang === 'hi' ? 'लेख खोजें' : 'Search articles'}
              className="w-full pl-10 pr-4 py-2.5 bg-[#F8F6F0] border border-[#DFD8C8] focus:border-[#C6A04A] focus:outline-none rounded-sm text-sm text-[#111111]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('ALL')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-sm border transition-colors cursor-pointer ${
                selectedCategory === 'ALL'
                  ? 'bg-[#111111] text-[#C6A04A] border-[#111111]'
                  : 'bg-[#F8F6F0] text-[#5A5852] border-[#DFD8C8] hover:border-[#C6A04A]'
              }`}
            >
              {lang === 'hi' ? 'सभी विषय' : 'All Topics'}
            </button>
            {categories.map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedCategory(key)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-sm border transition-colors cursor-pointer ${
                  selectedCategory === key
                    ? 'bg-[#111111] text-[#C6A04A] border-[#111111]'
                    : 'bg-[#F8F6F0] text-[#5A5852] border-[#DFD8C8] hover:border-[#C6A04A]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        {filtered.length === 0 ? (
          <div className="bg-white border border-[#E6E1D6] p-12 text-center rounded-sm">
            <p className="font-serif-legal text-2xl text-[#111111]">
              {lang === 'hi' ? 'कोई लेख नहीं मिला' : 'No matching articles found'}
            </p>
            <p className="text-sm text-[#5A5852] mt-2">
              {lang === 'hi'
                ? 'कृपया खोज शब्द बदलें या सभी विषय चुनें।'
                : 'Try adjusting your search query or clearing category filters.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((article) => (
              <article
                key={article.id}
                className="bg-white border border-[#E6E1D6] hover:border-[#C6A04A] rounded-sm p-6 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#C6A04A]">
                      {article.category[lang]}
                    </span>
                    {!article.isApprovedByAdvocate && (
                      <span className="text-[10px] px-2 py-0.5 bg-[#F8F6F0] border border-[#DFD8C8] text-[#6B675E] rounded-sm">
                        {lang === 'hi' ? 'प्रारूप (Draft)' : 'Draft'}
                      </span>
                    )}
                  </div>

                  <h2 className="font-serif-legal text-2xl font-semibold text-[#111111] leading-snug">
                    {article.title[lang]}
                  </h2>
                  <p className="text-sm text-[#5A5852] mt-3 leading-relaxed">
                    {article.excerpt[lang]}
                  </p>
                </div>

                <div className="pt-5 mt-6 border-t border-[#F0ECE2] space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#7A756B]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#C6A04A]" />
                      {article.publishedAt}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[#C6A04A]" />
                      {article.readTimeMinutes}{' '}
                      {lang === 'hi' ? 'मिनट पठन' : 'min read'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/blog/${article.slug}`)}
                    className="w-full py-2.5 bg-[#111111] hover:bg-[#252525] text-[#C6A04A] text-xs font-semibold rounded-sm inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>{lang === 'hi' ? 'पूरा लेख पढ़ें' : 'Read Full Article'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
