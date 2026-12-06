import { useLanguage } from "../context/LanguageContext.jsx";
import SahulatLogo from "./SahulatLogo.jsx";

export default function Footer() {
  const { lang, setLanguage, t } = useLanguage();

  return (
    <footer className="bg-white border-t border-slate-200 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-base font-bold text-slate-900 font-display">
            <SahulatLogo className="h-6 w-6" />
            <span>{t.brand}</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600">{t.footer.tagline}</p>
        </div>

        <div className="flex flex-col sm:items-end gap-2">
          <div className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`px-2.5 py-1 rounded font-semibold cursor-pointer ${
                lang === "en"
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLanguage("ur")}
              className={`px-2.5 py-1 rounded font-semibold cursor-pointer ${
                lang === "ur"
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              اردو
            </button>
          </div>
          <p className="text-xs text-slate-500">{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
