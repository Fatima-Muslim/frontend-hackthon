import gsap from "gsap";
import { CalendarClock, MapPin, Search, ShieldCheck, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext.jsx";
import { CITY_LABELS, formatPkr } from "../i18n/translations.js";

const CITIES = ["all", "Lahore", "Karachi", "Islamabad", "Rawalpindi"];
const CATEGORIES = ["all", "home", "health", "tutoring"];

export default function ServiceMarketplace({
  services,
  loading,
  error,
  category,
  city,
  search,
  onCategoryChange,
  onCityChange,
  onSearchChange,
  onSelectService,
  onResetFilters,
}) {
  const { lang, t } = useLanguage();
  const gridRef = useRef(null);
  const [failedImgs, setFailedImgs] = useState({});

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !gridRef.current || services.length === 0) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".service-card-item", {
        y: 12,
        opacity: 0,
        duration: 0.35,
        stagger: 0.04,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    }, gridRef);

    return () => ctx.revert();
  }, [services, category, city]);

  const getCategoryLabel = (cat) => {
    if (cat === "all") return t.marketplace.allCategories;
    return t.marketplace.categories[cat] || cat;
  };

  const getCityLabel = (c) => {
    if (c === "all") return t.marketplace.allCities;
    return CITY_LABELS[c]?.[lang] || c;
  };

  return (
    <section id="services" className="py-14 lg:py-20 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 font-display text-balance">
              {t.marketplace.sectionTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              {t.marketplace.sectionSubtitle}
            </p>
          </div>

          {/* Search & City Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search className="h-4 w-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t.marketplace.searchPlaceholder}
                className="w-full sm:w-64 ps-9 pe-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-800"
              />
            </div>

            <div className="relative">
              <MapPin className="h-4 w-4 text-slate-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
              <select
                aria-label="Filter by Pakistani city"
                value={city}
                onChange={(e) => onCityChange(e.target.value)}
                className="w-full sm:w-44 ps-9 pe-8 py-2.5 text-sm font-medium bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-emerald-800 cursor-pointer"
              >
                {CITIES.map((c) => (
                  <option key={c} value={c}>
                    {getCityLabel(c)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Category Segmented Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onCategoryChange(cat)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? "bg-emerald-800 text-white"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                {getCategoryLabel(cat)}
              </button>
            );
          })}
        </div>

        {/* Error / Loading / Grid */}
        {error && (
          <div className="p-4 bg-white border border-red-200 rounded-lg text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden animate-pulse"
              >
                <div className="aspect-[4/3] bg-slate-200" />
                <div className="p-5 space-y-3">
                  <div className="h-3 w-2/3 bg-slate-200 rounded" />
                  <div className="h-5 w-full bg-slate-200 rounded" />
                  <div className="h-4 w-1/2 bg-slate-200 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : services.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
            <h3 className="text-lg font-semibold text-slate-900">
              {t.marketplace.emptyTitle}
            </h3>
            <p className="text-sm text-slate-600">{t.marketplace.emptySubtitle}</p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-2 inline-flex items-center px-4 py-2 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg cursor-pointer"
            >
              {t.marketplace.resetFilters}
            </button>
          </div>
        ) : (
          <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const title = lang === "ur" ? service.titleUr : service.titleEn;
              const desc = lang === "ur" ? service.descriptionUr : service.descriptionEn;
              const subCat = lang === "ur" ? service.subCategoryUr : service.subCategoryEn;
              const providerName =
                lang === "ur" ? service.providerNameUr || service.providerName : service.providerName;
              const unit = lang === "ur" ? service.unitUr : service.unitEn;
              const cityLabel = CITY_LABELS[service.city]?.[lang] || service.city;
              const hasFailed = Boolean(failedImgs[service.id]);

              return (
                <article
                  key={service.id}
                  className="service-card-item bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden">
                    {service.imageUrl && !hasFailed ? (
                      <img
                        src={service.imageUrl}
                        alt={title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImgs((prev) => ({ ...prev, [service.id]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-700 p-6 text-center">
                        <span className="font-semibold text-sm">{subCat}</span>
                      </div>
                    )}
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      {/* Unboxed Metadata Line (Zero-Pill Rule) */}
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                        <span>{cityLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{subCat}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-slate-700 font-medium tabular-nums">
                          <Star className="h-3.5 w-3.5 text-amber-600 fill-amber-500" />
                          {Number(service.rating).toFixed(1)} ({service.reviewCount})
                        </span>
                      </div>

                      <h3 className="text-base font-semibold text-slate-900 leading-snug">
                        {title}
                      </h3>

                      <p className="text-sm text-slate-600 line-clamp-2">{desc}</p>

                      <div className="pt-1 flex items-center gap-3 text-xs text-slate-600">
                        <span className="inline-flex items-center gap-1 truncate">
                          <ShieldCheck className="h-3.5 w-3.5 text-emerald-800 shrink-0" />
                          <span className="truncate">{providerName}</span>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 tabular-nums">
                          <CalendarClock className="h-3.5 w-3.5 text-slate-400" />
                          {service.responseMins} {t.marketplace.mins}
                        </span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-base font-bold text-slate-900 tabular-nums">
                          {formatPkr(service.pricePkr)}
                        </div>
                        <div className="text-xs text-slate-500">{unit}</div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectService(service)}
                        className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {t.marketplace.bookNow}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
