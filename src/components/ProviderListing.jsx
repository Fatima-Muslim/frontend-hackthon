import { MapPin, MessageCircle, Search, ShieldCheck, Star } from "lucide-react";
import { useMemo, useState } from "react";
import { formatPkr } from "../i18n/translations.js";

const FILTER_TABS = ["All", "Home Services", "Health", "Bills & Top-ups", "Education"];
const CITY_FILTERS = ["All", "Lahore", "Karachi", "Islamabad", "Rawalpindi"];

function AquaPureVectorGraphic() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#F3F8F4] to-[#E0F2FE] flex items-center justify-center p-6">
      <svg viewBox="0 0 180 120" className="w-40 h-28" aria-hidden="true">
        <rect x="20" y="18" width="42" height="84" rx="12" fill="#1D5FA8" />
        <rect x="69" y="18" width="42" height="84" rx="12" fill="#1E7A3E" />
        <rect x="118" y="18" width="42" height="84" rx="12" fill="#0F2A44" />
        <circle cx="41" cy="52" r="9" fill="#FFFFFF" fillOpacity="0.9" />
        <circle cx="90" cy="52" r="9" fill="#A7F3D0" />
        <circle cx="139" cy="52" r="9" fill="#FF7A29" />
      </svg>
    </div>
  );
}

export default function ProviderListing({
  lang,
  providers,
  activeCategory,
  onCategoryChange,
  onBookProvider,
  onChatProvider,
}) {
  const [city, setCity] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return providers.filter((p) => {
      if (activeCategory !== "All" && p.category !== activeCategory) return false;
      if (city !== "All" && p.city !== city) return false;
      if (query.trim()) {
        const hay = `${p.name} ${p.trade} ${p.tradeUr} ${p.area} ${p.category}`.toLowerCase();
        if (!hay.includes(query.trim().toLowerCase())) return false;
      }
      return true;
    });
  }, [providers, activeCategory, city, query]);

  return (
    <section
      id="providers-section"
      className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-[#0F2A44]">
            {lang === "ur"
              ? "تصدیق شدہ ماہرین (۱۲ پروفائلز)"
              : "12 Verified Pakistani Professionals"}
          </h2>
          <p className="text-sm text-slate-600">
            Transparent PKR pricing, CNIC-verified profiles, and instant booking.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative">
            <Search className="h-4 w-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search plumber, doctor, DHA..."
              className="w-full sm:w-64 ps-10 pe-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-2xl focus:outline-none focus:border-[#1E7A3E]"
            />
          </div>

          <div className="relative">
            <MapPin className="h-4 w-4 text-[#1E7A3E] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full sm:w-44 ps-9 pe-6 py-2.5 text-sm font-semibold bg-white border border-slate-200 rounded-2xl text-[#0F2A44] cursor-pointer"
            >
              {CITY_FILTERS.map((c) => (
                <option key={c} value={c}>
                  {c === "All" ? "All Cities" : c}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Category Filter Buttons */}
      <div className="flex flex-wrap items-center gap-2">
        {FILTER_TABS.map((tab) => {
          const active = activeCategory === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => onCategoryChange(tab)}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-2xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? "bg-[#1E7A3E] text-white"
                  : "bg-white text-[#0F2A44] border border-slate-200 hover:bg-[#F3F8F4]"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* 12 Providers Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 text-center soft-shadow border border-slate-100 space-y-3">
          <div className="text-base font-bold text-[#0F2A44]">
            No providers match these filters
          </div>
          <button
            type="button"
            onClick={() => {
              onCategoryChange("All");
              setCity("All");
              setQuery("");
            }}
            className="px-5 py-2 text-xs font-bold text-white bg-[#1E7A3E] rounded-2xl cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <article
              key={p.id}
              className="bg-white rounded-3xl soft-shadow border border-slate-200/70 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3F8F4]">
                {p.customVector === "aquapure" ? (
                  <AquaPureVectorGraphic />
                ) : (
                  <img
                    src={p.imageUrl}
                    alt={`${p.name} — ${p.trade}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  {/* Unboxed Metadata Line */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-slate-500">
                      {p.category} · {p.experience}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-[#1E7A3E]">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Verified
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-[#0F2A44] leading-snug">
                    {p.name}
                  </h3>

                  <p className="text-sm font-medium text-slate-600">
                    {lang === "ur" ? p.tradeUr : p.trade}
                  </p>

                  <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                    <span className="inline-flex items-center gap-1 truncate">
                      <MapPin className="h-3.5 w-3.5 text-[#1D5FA8] shrink-0" />
                      <span className="truncate">{p.area}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-[#0F2A44] tabular-nums shrink-0">
                      <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                      {p.rating} ({p.reviews})
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-base font-extrabold text-[#1E7A3E] tabular-nums">
                      {formatPkr(p.pricePkr)}
                    </div>
                    <div className="text-[11px] text-slate-500">{p.unit}</div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onChatProvider(p.id)}
                      className="inline-flex items-center justify-center h-9 w-9 rounded-2xl bg-[#F3F8F4] text-[#1D5FA8] hover:bg-[#e5f2e8] transition-colors cursor-pointer"
                      aria-label={`Chat with ${p.name}`}
                      title="Chat"
                    >
                      <MessageCircle className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onBookProvider(p)}
                      className="px-4 py-2 text-xs font-bold text-white bg-[#1E7A3E] hover:bg-[#176231] rounded-2xl transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
