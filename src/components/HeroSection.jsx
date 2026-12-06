import gsap from "gsap";
import { ArrowRight, Globe, ShieldCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext.jsx";

const HERO_IMAGE = "/src/assets/images/hero_sahulat_pakistan_1796551314681.jpg";

export default function HeroSection({ onExploreServices, onGoToBills }) {
  const { lang, setLanguage, t } = useLanguage();
  const rootRef = useRef(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={rootRef} className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 lg:pb-16">
        {/* Workspace Utility Toolbar: Regional Trust + Bilingual EN/UR Switch */}
        <div className="hero-stagger flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-100">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
            <ShieldCheck className="h-4 w-4 text-emerald-800 shrink-0" />
            <span>{t.hero.regionMarker}</span>
          </div>

          <div
            role="group"
            aria-label={t.hero.langLabel}
            className="inline-flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg"
          >
            <span className="px-2 text-xs text-slate-500 inline-flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.hero.langLabel}</span>
            </span>
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === "en"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLanguage("ur")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === "ur"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              اردو
            </button>
          </div>
        </div>

        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <h1
              className="hero-stagger font-display font-bold tracking-tight text-slate-900 text-balance"
              style={{ fontSize: "clamp(2.1rem, 3.8vw, 3.35rem)", lineHeight: 1.15 }}
            >
              {t.hero.title}
            </h1>

            <p className="hero-stagger text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {t.hero.subtitle}
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>

              <button
                type="button"
                onClick={onGoToBills}
                className="inline-flex items-center px-5 py-3 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.hero.secondaryCta}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 hero-stagger">
            <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Sahulat verified home technician arriving at an Islamabad residence"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-emerald-900 to-slate-900 text-white p-8 text-center">
                  <span className="font-display text-xl font-semibold">{t.brand}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Tabular KPI Strip */}
        <div className="hero-stagger mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {t.hero.stats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 tabular-nums font-display">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
