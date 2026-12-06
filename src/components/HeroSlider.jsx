import { ChevronLeft, ChevronRight, Globe, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { HERO_SLIDES } from "../data/sahulatData.js";
import { formatPkr } from "../i18n/translations.js";

export default function HeroSlider({ lang, onChangeLang, onSlideAction }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reducedMotion) return undefined;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = HERO_SLIDES[index];
  const prevSlide = () =>
    setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section className="pt-5 pb-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-5">
      {/* Clean Workspace Bar: Region + EN/UR Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F2A44]/80">
          <ShieldCheck className="h-4 w-4 text-[#1E7A3E] shrink-0" />
          <span>Lahore · Karachi · Islamabad · Rawalpindi · PKR Verified</span>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-2xl soft-shadow">
          <Globe className="h-3.5 w-3.5 text-slate-400 ms-2 me-1" />
          <button
            type="button"
            onClick={() => onChangeLang("en")}
            className={`px-3 py-1 text-xs font-bold rounded-xl transition-colors cursor-pointer ${
              lang === "en"
                ? "bg-[#1E7A3E] text-white"
                : "text-[#0F2A44] hover:bg-[#F3F8F4]"
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => onChangeLang("ur")}
            className={`px-3 py-1 text-xs font-bold rounded-xl transition-colors cursor-pointer ${
              lang === "ur"
                ? "bg-[#1E7A3E] text-white"
                : "text-[#0F2A44] hover:bg-[#F3F8F4]"
            }`}
          >
            اردو
          </button>
        </div>
      </div>

      {/* 4-Slide Interactive Hero Slider */}
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative rounded-3xl overflow-hidden soft-shadow border border-slate-200/80 bg-[#0F2A44] h-[440px] sm:h-[500px]"
      >
        <img
          key={current.id}
          src={current.imageUrl}
          alt={lang === "ur" ? current.titleUr : current.titleEn}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-opacity duration-500"
        />

        {/* Measured Gradient Scrim for 4.5:1+ Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F2A44]/90 via-[#0F2A44]/55 to-transparent" />

        {/* Content Overlay */}
        <div className="absolute inset-0 p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
          <div className="max-w-xl my-auto space-y-4 text-white">
            <div className="text-xs font-bold uppercase tracking-wider text-[#A7F3D0]">
              {current.category} · Starting {formatPkr(current.startingPkr)}
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight text-balance">
              {lang === "ur" ? current.titleUr : current.titleEn}
            </h1>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-lg">
              {lang === "ur" ? current.subtitleUr : current.subtitleEn}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSlideAction(current.category)}
                className="px-6 py-3 text-sm font-bold text-white rounded-2xl transition-transform hover:-translate-y-0.5 cursor-pointer"
                style={{ backgroundColor: current.accentColor }}
              >
                {lang === "ur" ? current.ctaUr : current.ctaEn}
              </button>
            </div>
          </div>

          {/* Bottom Controls: Arrows + Dots */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`Slide ${idx + 1}: ${s.category}`}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    idx === index ? "w-8 bg-white" : "w-2.5 bg-white/45 hover:bg-white/75"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="h-10 w-10 rounded-2xl glass-surface text-[#0F2A44] flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="h-10 w-10 rounded-2xl glass-surface text-[#0F2A44] flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
