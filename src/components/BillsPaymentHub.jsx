import { CheckCircle2, ReceiptText } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { formatPkr } from "../i18n/translations.js";
import { api } from "../services/api.js";

const BILL_IMAGE = "/src/assets/images/service_bills_fintech_1796551316627.jpg";

export default function BillsPaymentHub({ onRequireAuth, onBillPaid }) {
  const { lang, t } = useLanguage();
  const { isAuthenticated } = useAuth();

  const [billers, setBillers] = useState([]);
  const [selectedCode, setSelectedCode] = useState("LESCO");
  const [consumerNumber, setConsumerNumber] = useState("14112233445566");
  const [inquiry, setInquiry] = useState(null);
  const [channel, setChannel] = useState("raast");
  const [loadingInquiry, setLoadingInquiry] = useState(false);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");
  const [paidReceipt, setPaidReceipt] = useState(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    let active = true;
    api
      .listBillers()
      .then((res) => {
        if (active && Array.isArray(res.billers)) {
          setBillers(res.billers);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const currentBiller = billers.find((b) => b.code === selectedCode);

  const handleFetchBill = async (e) => {
    e.preventDefault();
    setError("");
    setPaidReceipt(null);
    setLoadingInquiry(true);
    try {
      const res = await api.inquireBill({
        billerCode: selectedCode,
        consumerNumber: consumerNumber.trim(),
      });
      setInquiry(res.inquiry);
    } catch (err) {
      setError(err.message);
      setInquiry(null);
    } finally {
      setLoadingInquiry(false);
    }
  };

  const handlePayBill = async () => {
    if (!inquiry) return;

    setPaying(true);
    setError("");
    try {
      if (isAuthenticated) {
        const res = await api.payBill({
          billerCode: inquiry.billerCode,
          consumerNumber: inquiry.consumerNumber,
          consumerName: inquiry.consumerName,
          billingMonth: inquiry.billingMonth,
          paymentChannel: channel,
        });
        setPaidReceipt(res.payment);
        setInquiry(null);
        if (onBillPaid) onBillPaid(res.payment);
      } else {
        const localReceipt = {
          receiptCode: `BIL-${Math.floor(100000 + Math.random() * 899999)}`,
          billerCode: inquiry.billerCode,
          billerNameEn: inquiry.billerNameEn,
          billerNameUr: inquiry.billerNameUr,
          consumerNumber: inquiry.consumerNumber,
          totalPkr: inquiry.totalPkr,
          paymentChannel: channel,
        };
        setPaidReceipt(localReceipt);
        setInquiry(null);
        if (onBillPaid) onBillPaid(localReceipt);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setPaying(false);
    }
  };

  return (
    <section id="bills" className="py-14 lg:py-20 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Visual & Info */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 font-display text-balance">
                {t.bills.sectionTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {t.bills.sectionSubtitle}
              </p>
            </div>

            <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              {!imgError ? (
                <img
                  src={BILL_IMAGE}
                  alt="Pakistani utility bill payment ledger"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-700">
                  <ReceiptText className="h-10 w-10 text-emerald-800" />
                </div>
              )}
            </div>
          </div>

          {/* Right Interactive PKR Bill Settlement Console */}
          <div className="lg:col-span-7 bg-[#F3F8F4] border border-[#1E7A3E]/15 rounded-3xl p-6 sm:p-8 flex flex-col justify-center space-y-6 soft-shadow">
            <form onSubmit={handleFetchBill} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t.bills.billerLabel}
                  </label>
                  <select
                    value={selectedCode}
                    onChange={(e) => {
                      const nextCode = e.target.value;
                      setSelectedCode(nextCode);
                      const found = billers.find((b) => b.code === nextCode);
                      if (found) setConsumerNumber(found.sampleRef);
                      setInquiry(null);
                      setPaidReceipt(null);
                    }}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-emerald-800 cursor-pointer"
                  >
                    {billers.map((b) => (
                      <option key={b.code} value={b.code}>
                        {lang === "ur" ? b.nameUr : b.nameEn}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-semibold text-slate-700">
                      {t.bills.consumerLabel}
                    </label>
                    {currentBiller && (
                      <button
                        type="button"
                        onClick={() => setConsumerNumber(currentBiller.sampleRef)}
                        className="text-xs font-medium text-emerald-800 hover:underline cursor-pointer"
                      >
                        {t.bills.useSample}
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    value={consumerNumber}
                    onChange={(e) => setConsumerNumber(e.target.value)}
                    placeholder={t.bills.consumerPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 tabular-nums focus:outline-none focus:border-emerald-800"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loadingInquiry}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
              >
                {loadingInquiry ? t.bills.fetching : t.bills.fetchBill}
              </button>
            </form>

            {error && (
              <div className="p-3.5 bg-white border border-red-200 rounded-lg text-xs sm:text-sm text-red-700">
                {error}
              </div>
            )}

            {paidReceipt && (
              <div className="p-5 bg-white border border-emerald-200 rounded-xl space-y-2">
                <div className="flex items-center gap-2 text-emerald-800 font-semibold text-sm">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    {t.bills.paidSuccess}:{" "}
                    <span className="tabular-nums">{paidReceipt.receiptCode}</span>
                  </span>
                </div>
                <div className="text-xs text-slate-600 flex flex-wrap items-center gap-2 tabular-nums">
                  <span>{lang === "ur" ? paidReceipt.billerNameUr : paidReceipt.billerNameEn}</span>
                  <span aria-hidden="true">·</span>
                  <span>{formatPkr(paidReceipt.totalPkr)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.paymentMethods[paidReceipt.paymentChannel]}</span>
                </div>
              </div>
            )}

            {inquiry && (
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-5">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                  <div>
                    <div className="text-xs text-slate-500">{t.bills.consumerName}</div>
                    <div className="font-semibold text-slate-900 mt-0.5">
                      {inquiry.consumerName}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">{t.bills.billingMonth}</div>
                    <div className="font-semibold text-slate-900 mt-0.5">
                      {inquiry.billingMonth}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">{t.bills.dueDate}</div>
                    <div className="font-semibold text-slate-900 mt-0.5 tabular-nums">
                      {inquiry.dueDate}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <span>{t.bills.billAmount}</span>
                    <span className="tabular-nums font-medium text-slate-900">
                      {formatPkr(inquiry.amountPkr)}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>{t.bills.serviceFee}</span>
                    <span className="tabular-nums font-medium text-slate-900">
                      {formatPkr(inquiry.feePkr)}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-slate-900 pt-2 border-t border-slate-100">
                    <span>{t.bills.totalPayable}</span>
                    <span className="tabular-nums text-emerald-800">
                      {formatPkr(inquiry.totalPkr)}
                    </span>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <label className="text-xs font-semibold text-slate-700 whitespace-nowrap">
                      {t.bills.channelLabel}:
                    </label>
                    <select
                      value={channel}
                      onChange={(e) => setChannel(e.target.value)}
                      className="px-3 py-2 text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-900 cursor-pointer"
                    >
                      <option value="raast">{t.paymentMethods.raast}</option>
                      <option value="easypaisa">{t.paymentMethods.easypaisa}</option>
                      <option value="jazzcash">{t.paymentMethods.jazzcash}</option>
                      <option value="card">{t.paymentMethods.card}</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={handlePayBill}
                    disabled={paying}
                    className="px-6 py-2.5 text-sm font-bold text-white bg-[#1E7A3E] hover:bg-[#176231] disabled:opacity-60 rounded-2xl transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {paying
                      ? t.bills.paying
                      : `${t.bills.payNow} · ${formatPkr(inquiry.totalPkr)}`}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
