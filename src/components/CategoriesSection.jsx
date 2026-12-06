import { ArrowRight } from "lucide-react";
import { CATEGORIES_DATA } from "../data/sahulatData.js";

export default function CategoriesSection({ lang, activeCategory, onSelectCategory }) {
  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold text-[#0F2A44]">
            {lang === "ur" ? "مقبول سروسز کیٹیگریز" : "Browse by Category"}
          </h2>
          <p className="text-sm text-slate-600">
            {lang === "ur"
              ? "گھریلو سروسز، صحت، بل ادائیگی اور تعلیم"
              : "Tap any category to filter verified professionals across Pakistan."}
          </p>
        </div>

        {activeCategory !== "All" && (
          <button
            type="button"
            onClick={() => onSelectCategory("All")}
            className="text-xs font-bold text-[#1D5FA8] hover:underline cursor-pointer"
          >
            {lang === "ur" ? "تمام دیکھیں" : "Show All Categories"}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {CATEGORIES_DATA.map((cat) => {
          const isSelected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(isSelected ? "All" : cat.id)}
              className={`text-start rounded-3xl overflow-hidden soft-shadow border transition-transform duration-200 hover:-translate-y-1 cursor-pointer flex flex-col ${
                isSelected ? "border-[#1E7A3E] ring-2 ring-[#1E7A3E]/25" : "border-slate-200/80"
              }`}
              style={{ backgroundColor: cat.tintBg }}
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={cat.imageUrl}
                  alt={cat.titleEn}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-5 flex-1 w-full flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="text-base font-extrabold text-[#0F2A44]">
                    {lang === "ur" ? cat.titleUr : cat.titleEn}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    {lang === "ur" ? cat.subtitleUr : cat.subtitleEn}
                  </p>
                </div>

                <div
                  className="inline-flex items-center gap-1.5 text-xs font-bold"
                  style={{ color: cat.accent }}
                >
                  <span className="tabular-nums">{cat.count} providers</span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
