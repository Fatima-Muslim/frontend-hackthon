import { CheckCircle2, X } from "lucide-react";
import { useState } from "react";
import { formatPkr } from "../i18n/translations.js";

const TIME_SLOTS = [
  "09:00 AM – 11:00 AM",
  "11:00 AM – 01:00 PM",
  "03:00 PM – 05:00 PM",
  "06:00 PM – 08:00 PM",
];

export default function BookingModal({
  provider,
  user,
  onClose,
  onSubmitBooking,
  onGoToBookings,
}) {
  const defaultDate = new Date(Date.now() + 86400000).toISOString().slice(0, 10);

  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "+92 300 ");
  const [area, setArea] = useState("");
  const [date, setDate] = useState(defaultDate);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [savedBooking, setSavedBooking] = useState(null);

  if (!provider) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^(\+92|0)?3\d{2}[\s-]?\d{7}$/.test(phone.trim()) && phone.trim().length < 10) {
      setError("Please enter a valid Pakistani mobile number (e.g. +92 300 1234567).");
      return;
    }
    if (area.trim().length < 4) {
      setError("Please enter your street address / area.");
      return;
    }
    if (!date) {
      setError("Please select a preferred date.");
      return;
    }

    setError("");
    const created = onSubmitBooking({
      providerId: provider.id,
      providerName: provider.name,
      serviceTitle: provider.trade,
      category: provider.category,
      customerName: name.trim(),
      phone: phone.trim(),
      area: area.trim(),
      date,
      timeSlot,
      notes: notes.trim(),
      pricePkr: provider.pricePkr,
    });
    setSavedBooking(created);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2A44]/50 backdrop-blur-[2px]"
    >
      <div className="bg-white rounded-3xl soft-shadow border border-slate-200 w-full max-w-lg max-h-[92vh] overflow-y-auto p-6 sm:p-7 space-y-5">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <div className="text-xs font-bold text-[#1E7A3E]">
              {provider.category} · {provider.area}
            </div>
            <h3 className="text-xl font-extrabold text-[#0F2A44] mt-0.5">
              Book {provider.name}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">{provider.trade}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-[#0F2A44] rounded-xl cursor-pointer"
            aria-label="Close Booking Form"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {savedBooking ? (
          <div className="space-y-4 py-2">
            <div className="flex items-center gap-2 text-[#1E7A3E] font-bold text-base">
              <CheckCircle2 className="h-5 w-5" />
              <span>Booking Saved to My Bookings!</span>
            </div>

            <div className="bg-[#F3F8F4] rounded-2xl p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Reference</span>
                <span className="font-bold text-[#0F2A44] tabular-nums">
                  {savedBooking.id}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Date & Slot</span>
                <span className="font-semibold text-[#0F2A44] tabular-nums">
                  {savedBooking.date} · {savedBooking.timeSlot}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Estimated Total</span>
                <span className="font-extrabold text-[#1E7A3E] tabular-nums">
                  {formatPkr(savedBooking.pricePkr)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onClose}
                className="py-2.5 text-xs font-bold text-[#0F2A44] bg-slate-100 rounded-2xl cursor-pointer"
              >
                Continue Exploring
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToBookings();
                }}
                className="py-2.5 text-xs font-bold text-white bg-[#1E7A3E] rounded-2xl cursor-pointer"
              >
                View My Bookings
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center justify-between px-4 py-3 bg-[#F3F8F4] rounded-2xl text-sm">
              <span className="font-semibold text-[#0F2A44]">Service Rate</span>
              <span className="font-extrabold text-[#1E7A3E] tabular-nums">
                {formatPkr(provider.pricePkr)} / {provider.unit}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#0F2A44] mb-1">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Zainab Malik"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F7FAF8] border border-slate-200 rounded-2xl focus:outline-none focus:border-[#1E7A3E]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0F2A44] mb-1">
                  Phone *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+92 300 4128890"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F7FAF8] border border-slate-200 rounded-2xl tabular-nums focus:outline-none focus:border-[#1E7A3E]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0F2A44] mb-1">
                Area / Street Address *
              </label>
              <input
                type="text"
                required
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="House 14-B, DHA Phase 5, Lahore"
                className="w-full px-3.5 py-2.5 text-sm bg-[#F7FAF8] border border-slate-200 rounded-2xl focus:outline-none focus:border-[#1E7A3E]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#0F2A44] mb-1">
                  Date *
                </label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F7FAF8] border border-slate-200 rounded-2xl tabular-nums"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0F2A44] mb-1">
                  Time Slot *
                </label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F7FAF8] border border-slate-200 rounded-2xl"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0F2A44] mb-1">
                Notes
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Describe issue, gate code, or special instructions..."
                className="w-full px-3.5 py-2 text-sm bg-[#F7FAF8] border border-slate-200 rounded-2xl focus:outline-none focus:border-[#1E7A3E]"
              />
            </div>

            {error && (
              <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 text-sm font-bold text-white bg-[#1E7A3E] hover:bg-[#176231] rounded-2xl transition-colors cursor-pointer"
            >
              Confirm Booking · {formatPkr(provider.pricePkr)}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
