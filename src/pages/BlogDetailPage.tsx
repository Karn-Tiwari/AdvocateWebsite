import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  Copy,
  MessageCircle,
  Share2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface BlogDetailPageProps {
  slug: string;
}

export const BlogDetailPage: React.FC<BlogDetailPageProps> = ({ slug }) => {
  const { lang, navigate, articles, contactInfo, photos } = useApp();
  const [copied, setCopied] = useState(false);

  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="bg-[#F8F6F0] min-h-[70vh] flex items-center justify-center px-4 py-16">
        <div className="max-w-lg w-full bg-white border border-[#E6E1D6] p-8 text-center rounded-sm space-y-4">
          <h1 className="font-serif-legal text-3xl font-semibold text-[#111111]">
            {lang === 'hi' ? 'लेख उपलब्ध नहीं है' : 'Article Not Found'}
          </h1>
          <p className="text-sm text-[#5A5852]">
            {lang === 'hi'
              ? 'यह विधिक जागरूकता लेख हटाया जा चुका है या इसका लिंक बदल गया है।'
              : 'The requested legal awareness article could not be found.'}
          </p>
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111111] text-[#C6A04A] text-sm font-semibold rounded-sm cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'hi' ? 'सभी लेखों पर लौटें' : 'Back to Articles'}</span>
          </button>
        </div>
      </div>
    );
  }

  const related = articles
    .filter((a) => a.id !== article.id && a.status === 'published')
    .slice(0, 2);

  const shareUrl = window.location.href;
  const shareText = `${article.title[lang]} — ${contactInfo.name[lang]}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback ignored
    }
  };

  return (
    <div className="bg-[#F8F6F0] min-h-screen">
      {/* Header */}
      <section className="bg-[#111111] text-white py-12 sm:py-16 border-b border-[#C6A04A]/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C6A04A] hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{lang === 'hi' ? 'सभी विधिक लेख' : 'Back to Legal Awareness'}</span>
          </button>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs uppercase tracking-[0.16em] text-[#C6A04A] font-semibold">
              {article.category[lang]}
            </span>
            {!article.isApprovedByAdvocate && (
              <span className="text-[11px] px-2.5 py-0.5 bg-white/10 border border-[#C6A04A]/40 text-[#E6E1D6] rounded-sm">
                {lang === 'hi'
                  ? 'प्रारूप — अधिवक्ता अनुमोदन के अधीन'
                  : 'Draft — Pending Advocate Approval'}
              </span>
            )}
          </div>

          <h1 className="font-serif-legal text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
            {article.title[lang]}
          </h1>

          <div className="flex flex-wrap items-center gap-5 text-xs text-[#B9B3A5] pt-2">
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
        </div>
      </section>

      {/* Body */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <article className="bg-white border border-[#E6E1D6] rounded-sm p-6 sm:p-10 space-y-6">
          <p className="text-base sm:text-lg font-medium text-[#111111] leading-relaxed border-l-2 border-[#C6A04A] pl-4">
            {article.excerpt[lang]}
          </p>

          <div className="gold-divider" />

          <div className="space-y-5 text-[15px] sm:text-base text-[#2E2D29] leading-[1.85]">
            {article.content[lang].map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Informational Legal Disclaimer */}
          <div className="mt-8 p-4 bg-[#F8F6F0] border border-[#E6E1D6] rounded-sm text-xs text-[#5A5852] leading-relaxed">
            <strong>{lang === 'hi' ? 'अस्वीकरण:' : 'Disclaimer:'}</strong>{' '}
            {lang === 'hi'
              ? 'यह लेख केवल सामान्य विधिक जागरूकता के लिए है और इसे किसी विशेष प्रकरण पर विधिक सलाह न माना जाए। विधिक सहायता के लिए कृपया चेंबर से प्रत्यक्ष परामर्श लें।'
              : 'This article is intended solely for general public legal awareness and should not be construed as formal legal advice for any specific matter.'}
          </div>

          {/* Social Share Bar */}
          <div className="pt-6 border-t border-[#E6E1D6] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#5A5852]">
              <Share2 className="w-4 h-4 text-[#C6A04A]" />
              <span>{lang === 'hi' ? 'लेख साझा करें' : 'Share Article'}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`${shareText}\n${shareUrl}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#F8F6F0] hover:bg-[#111111] hover:text-[#C6A04A] border border-[#DFD8C8] text-xs font-semibold rounded-sm transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                  shareText
                )}&url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#F8F6F0] hover:bg-[#111111] hover:text-[#C6A04A] border border-[#DFD8C8] text-xs font-semibold rounded-sm transition-colors"
              >
                <span>X / Twitter</span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#F8F6F0] hover:bg-[#111111] hover:text-[#C6A04A] border border-[#DFD8C8] text-xs font-semibold rounded-sm transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{lang === 'hi' ? 'लिंक कॉपी हुआ' : 'Link Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{lang === 'hi' ? 'लिंक कॉपी करें' : 'Copy Link'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </article>

        {/* Author Card */}
        <div className="bg-white border border-[#E6E1D6] rounded-sm p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <img
              src={photos.portraitUrl}
              alt={contactInfo.name[lang]}
              className="w-16 h-16 rounded-sm object-cover object-top border border-[#C6A04A]/50 shrink-0"
            />
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#C6A04A] font-semibold">
                {lang === 'hi' ? 'लेखक परिचय' : 'AUTHOR'}
              </p>
              <h3 className="font-serif-legal text-xl font-semibold text-[#111111]">
                {contactInfo.name[lang]}
              </h3>
              <p className="text-xs text-[#5A5852]">
                {contactInfo.qualification} • {contactInfo.enrollmentNumber} •{' '}
                {contactInfo.court[lang]}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate('/appointment')}
            className="px-5 py-2.5 bg-[#111111] text-[#C6A04A] text-xs font-semibold rounded-sm hover:bg-[#252525] transition-colors cursor-pointer shrink-0"
          >
            {lang === 'hi' ? 'परामर्श अनुरोध' : 'Request Consultation'}
          </button>
        </div>

        {/* Related Articles */}
        {related.length > 0 && (
          <div className="space-y-4">
            <h2 className="font-serif-legal text-2xl font-semibold text-[#111111]">
              {lang === 'hi' ? 'संबंधित विधिक लेख' : 'Related Articles'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#E6E1D6] hover:border-[#C6A04A] p-5 rounded-sm flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.14em] text-[#C6A04A] font-semibold">
                      {item.category[lang]}
                    </span>
                    <h3 className="font-serif-legal text-xl font-semibold text-[#111111] mt-1">
                      {item.title[lang]}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/blog/${item.slug}`)}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111] hover:text-[#C6A04A] cursor-pointer"
                  >
                    <span>{lang === 'hi' ? 'लेख पढ़ें' : 'Read Article'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
