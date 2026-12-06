import { CheckCircle2, FileUp, RefreshCw } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { CITY_LABELS, formatPkr } from "../i18n/translations.js";
import { api } from "../services/api.js";

const STATUS_TEXT_COLOR = {
  pending: "text-amber-800",
  confirmed: "text-emerald-800",
  in_progress: "text-sky-800",
  completed: "text-emerald-900",
  cancelled: "text-slate-500",
};

export default function OrdersAndProviderPanel({
  activeTab,
  onTabChange,
  bookings,
  bills,
  loadingActivity,
  lastSyncedAt,
  onRefresh,
  onBookingUpdated,
  onServiceCreated,
  onOpenAuth,
}) {
  const { lang, t } = useLanguage();
  const { user, isAuthenticated, refreshProfile } = useAuth();

  const [docUploading, setDocUploading] = useState(false);
  const [docMessage, setDocMessage] = useState("");
  const [docError, setDocError] = useState("");

  const [titleEn, setTitleEn] = useState("");
  const [titleUr, setTitleUr] = useState("");
  const [category, setCategory] = useState("home");
  const [subCategoryEn, setSubCategoryEn] = useState("Electrical & Solar");
  const [city, setCity] = useState(user?.city || "Lahore");
  const [pricePkr, setPricePkr] = useState("2200");
  const [descriptionEn, setDescriptionEn] = useState("");
  const [publishing, setPublishing] = useState(false);
  const [publishMessage, setPublishMessage] = useState("");
  const [publishError, setPublishError] = useState("");

  const handleStatusChange = async (bookingId, nextStatus) => {
    try {
      const res = await api.updateBookingStatus(bookingId, nextStatus);
      if (onBookingUpdated) onBookingUpdated(res.booking);
    } catch {
      // Handled on next poll or user retry
    }
  };

  const handleProviderDocUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setDocUploading(true);
    setDocError("");
    setDocMessage("");
    try {
      const res = await api.uploadFile(file, "provider");
      await refreshProfile();
      setDocMessage(`${t.orders.docVerified}: ${res.filename}`);
    } catch (err) {
      setDocError(err.message);
    } finally {
      setDocUploading(false);
      e.target.value = "";
    }
  };

  const handleCreateService = async (e) => {
    e.preventDefault();
    setPublishing(true);
    setPublishError("");
    setPublishMessage("");
    try {
      const res = await api.createService({
        titleEn,
        titleUr: titleUr || titleEn,
        category,
        subCategoryEn,
        city,
        pricePkr: Number(pricePkr),
        descriptionEn,
        descriptionUr: descriptionEn,
      });
      setTitleEn("");
      setTitleUr("");
      setDescriptionEn("");
      setPublishMessage(
        `${lang === "ur" ? res.service.titleUr : res.service.titleEn} — ${formatPkr(
          res.service.pricePkr
        )}`
      );
      if (onServiceCreated) onServiceCreated(res.service);
    } catch (err) {
      setPublishError(err.message);
    } finally {
      setPublishing(false);
    }
  };

  return (
    <section id="activity" className="py-14 lg:py-20 bg-[#F8F9FA]">
      <div id="provider" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 font-display text-balance">
              {t.orders.sectionTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              {t.orders.sectionSubtitle}
            </p>
          </div>

          {isAuthenticated && (
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500 tabular-nums">
                {t.orders.syncActive}
                {lastSyncedAt
                  ? ` · ${new Date(lastSyncedAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit",
                    })}`
                  : ""}
              </span>
              <button
                type="button"
                onClick={onRefresh}
                disabled={loadingActivity}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${loadingActivity ? "animate-spin" : ""}`}
                />
                <span>{t.orders.refreshNow}</span>
              </button>
            </div>
          )}
        </div>

        {/* Workspace Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
          {[
            { id: "bookings", label: `${t.orders.tabBookings} (${bookings.length})` },
            { id: "bills", label: `${t.orders.tabBills} (${bills.length})` },
            { id: "provider", label: t.orders.tabProvider },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? "bg-slate-900 text-white"
                  : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {!isAuthenticated ? (
          <div className="bg-white border border-slate-200 rounded-xl p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h3 className="text-lg font-semibold text-slate-900">
                {t.orders.signInPromptTitle}
              </h3>
              <p className="text-sm text-slate-600 max-w-xl">
                {t.orders.signInPromptBody}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenAuth("login")}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg cursor-pointer whitespace-nowrap"
              >
                {t.auth.submitSignIn}
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth("register")}
                className="px-5 py-2.5 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg cursor-pointer whitespace-nowrap"
              >
                {t.auth.submitRegister}
              </button>
            </div>
          </div>
        ) : activeTab === "bookings" ? (
          bookings.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-sm text-slate-600">
              {t.orders.emptyBookings}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
              {bookings.map((b) => {
                const isProviderOwner =
                  user?.role === "provider" && b.providerId === user.id;
                const isCustomerOwner = b.customerId === user?.id;
                return (
                  <div
                    key={b.id}
                    className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
                        <span className="font-semibold text-slate-800">
                          {b.referenceCode}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{CITY_LABELS[b.city]?.[lang] || b.city}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {b.scheduledDate} · {b.scheduledSlot}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={`font-semibold ${
                            STATUS_TEXT_COLOR[b.status] || "text-slate-700"
                          }`}
                        >
                          {t.statuses[b.status] || b.status}
                        </span>
                      </div>

                      <div className="text-base font-semibold text-slate-900">
                        {lang === "ur" ? b.serviceTitleUr : b.serviceTitleEn}
                      </div>

                      <div className="text-xs text-slate-600">
                        {b.providerName} — {b.address}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 justify-between lg:justify-end">
                      <div className="text-end">
                        <div className="text-sm font-bold text-slate-900 tabular-nums">
                          {formatPkr(b.amountPkr)}
                        </div>
                        <div className="text-xs text-slate-500">
                          {t.paymentMethods[b.paymentMethod] || b.paymentMethod}
                        </div>
                      </div>

                      {isCustomerOwner && b.status === "pending" && (
                        <button
                          type="button"
                          onClick={() => handleStatusChange(b.id, "cancelled")}
                          className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                        >
                          {t.orders.cancelBooking}
                        </button>
                      )}

                      {isProviderOwner && b.status === "pending" && (
                        <button
                          type="button"
                          onClick={() => handleStatusChange(b.id, "confirmed")}
                          className="px-3 py-1.5 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg cursor-pointer"
                        >
                          {t.orders.confirmBooking}
                        </button>
                      )}

                      {isProviderOwner && b.status === "confirmed" && (
                        <button
                          type="button"
                          onClick={() => handleStatusChange(b.id, "in_progress")}
                          className="px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
                        >
                          {t.orders.startJob}
                        </button>
                      )}

                      {isProviderOwner && b.status === "in_progress" && (
                        <button
                          type="button"
                          onClick={() => handleStatusChange(b.id, "completed")}
                          className="px-3 py-1.5 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg cursor-pointer"
                        >
                          {t.orders.completeJob}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )
        ) : activeTab === "bills" ? (
          bills.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-sm text-slate-600">
              {t.bills.noReceipts}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
              {bills.map((bill) => (
                <div
                  key={bill.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
                      <span className="font-semibold text-slate-800">
                        {bill.receiptCode}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{bill.billerCode}</span>
                      <span aria-hidden="true">·</span>
                      <span>{bill.consumerNumber}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-emerald-800 font-semibold">
                        {t.statuses.paid}
                      </span>
                    </div>
                    <div className="text-base font-semibold text-slate-900">
                      {lang === "ur" ? bill.billerNameUr : bill.billerNameEn}
                    </div>
                    <div className="text-xs text-slate-600">
                      {bill.consumerName} · {bill.billingMonth}
                    </div>
                  </div>

                  <div className="text-start sm:text-end">
                    <div className="text-base font-bold text-slate-900 tabular-nums">
                      {formatPkr(bill.totalPkr)}
                    </div>
                    <div className="text-xs text-slate-500">
                      {t.paymentMethods[bill.paymentChannel] || bill.paymentChannel}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : user?.role !== "provider" ? (
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-sm text-slate-600">
            {t.orders.providerOnlyNotice}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* CNIC / Trade License Upload Card */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h3 className="text-lg font-semibold text-slate-900">
                {t.orders.providerDocTitle}
              </h3>
              <p className="text-sm text-slate-600">{t.orders.providerDocHint}</p>

              <label className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer">
                <FileUp className="h-4 w-4" />
                <span>
                  {docUploading ? t.orders.uploading : t.orders.uploadDocBtn}
                </span>
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp,.pdf"
                  onChange={handleProviderDocUpload}
                  className="sr-only"
                />
              </label>

              {user?.cnicVerified && (
                <div className="flex items-center gap-2 text-xs font-medium text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{t.orders.docVerified}</span>
                </div>
              )}

              {docMessage && (
                <div className="text-xs text-emerald-800 font-medium">{docMessage}</div>
              )}
              {docError && (
                <div className="text-xs text-red-700 font-medium">{docError}</div>
              )}
            </div>

            {/* Publish New PKR Service Form */}
            <form
              onSubmit={handleCreateService}
              className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4"
            >
              <h3 className="text-lg font-semibold text-slate-900">
                {t.orders.providerSectionTitle}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Title (English)
                  </label>
                  <input
                    type="text"
                    required
                    value={titleEn}
                    onChange={(e) => setTitleEn(e.target.value)}
                    placeholder="Solar Inverter & Battery Setup"
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    عنوان (اردو)
                  </label>
                  <input
                    type="text"
                    value={titleUr}
                    onChange={(e) => setTitleUr(e.target.value)}
                    placeholder="سولر انورٹر اور بیٹری تنصیب"
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                  >
                    <option value="home">{t.marketplace.categories.home}</option>
                    <option value="health">{t.marketplace.categories.health}</option>
                    <option value="tutoring">{t.marketplace.categories.tutoring}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    City
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                  >
                    {Object.keys(CITY_LABELS).map((c) => (
                      <option key={c} value={c}>
                        {CITY_LABELS[c][lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Rate (PKR / Rs.)
                  </label>
                  <input
                    type="number"
                    min="100"
                    required
                    value={pricePkr}
                    onChange={(e) => setPricePkr(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Specialty
                  </label>
                  <input
                    type="text"
                    value={subCategoryEn}
                    onChange={(e) => setSubCategoryEn(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Service Description
                  </label>
                  <input
                    type="text"
                    required
                    value={descriptionEn}
                    onChange={(e) => setDescriptionEn(e.target.value)}
                    placeholder="Includes inspection, wiring check, and 30-day warranty."
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                  />
                </div>
              </div>

              {publishMessage && (
                <div className="text-xs font-medium text-emerald-800">{publishMessage}</div>
              )}
              {publishError && (
                <div className="text-xs font-medium text-red-700">{publishError}</div>
              )}

              <button
                type="submit"
                disabled={publishing}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg cursor-pointer"
              >
                {publishing ? t.orders.publishing : t.orders.publishServiceBtn}
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
