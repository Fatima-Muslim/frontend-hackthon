import {
  Bell,
  CalendarCheck,
  CheckCircle2,
  Clock,
  MessageCircle,
  Plus,
  XCircle,
} from "lucide-react";
import { formatPkr } from "../i18n/translations.js";

const STATUS_STYLES = {
  Pending: {
    chip: "bg-amber-100 text-amber-800 border-amber-200",
    Icon: Clock,
  },
  Confirmed: {
    chip: "bg-emerald-100 text-emerald-800 border-emerald-200",
    Icon: CheckCircle2,
  },
  Completed: {
    chip: "bg-sky-100 text-sky-800 border-sky-200",
    Icon: CalendarCheck,
  },
  Cancelled: {
    chip: "bg-rose-100 text-rose-800 border-rose-200",
    Icon: XCircle,
  },
};

export default function UserDashboard({
  user,
  bookings,
  unreadCount,
  onOpenExplore,
  onOpenChat,
  onOpenNotifications,
  onCancelBooking,
}) {
  const totalCount = bookings.length;
  const pendingCount = bookings.filter((b) => b.status === "Pending").length;
  const completedCount = bookings.filter((b) => b.status === "Completed").length;

  return (
    <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Welcome Banner Card */}
      <div className="rounded-3xl bg-gradient-to-r from-[#1E7A3E] to-[#1D5FA8] text-white p-6 sm:p-8 soft-shadow flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-emerald-100">
            User Dashboard · {user?.city || "Lahore"}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold">
            Assalam-o-Alaikum, {user?.name || "Zainab Malik"}
          </h1>
          <p className="text-sm text-emerald-50 max-w-xl">
            Track your active home visits, message verified technicians, and manage upcoming
            schedules in one place.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenNotifications}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold bg-white/15 hover:bg-white/25 rounded-2xl transition-colors cursor-pointer"
          >
            <Bell className="h-4 w-4" />
            <span>Notifications ({unreadCount})</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenChat("prov-1")}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold bg-white text-[#0F2A44] hover:bg-[#F3F8F4] rounded-2xl transition-colors cursor-pointer"
          >
            <MessageCircle className="h-4 w-4 text-[#1E7A3E]" />
            <span>Open Chat</span>
          </button>

          <button
            type="button"
            onClick={onOpenExplore}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold bg-[#FF7A29] hover:bg-[#ea6a1e] text-white rounded-2xl transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Book Service</span>
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white rounded-3xl p-6 soft-shadow border border-slate-100">
          <div className="text-xs font-semibold text-slate-500">Total Bookings</div>
          <div className="text-3xl font-extrabold text-[#0F2A44] mt-2 tabular-nums">
            {totalCount}
          </div>
          <div className="text-xs text-[#1E7A3E] font-medium mt-1">
            Saved in localStorage
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 soft-shadow border border-slate-100">
          <div className="text-xs font-semibold text-slate-500">Pending Visits</div>
          <div className="text-3xl font-extrabold text-[#FF7A29] mt-2 tabular-nums">
            {pendingCount}
          </div>
          <div className="text-xs text-slate-500 mt-1">Awaiting technician arrival</div>
        </div>

        <div className="bg-white rounded-3xl p-6 soft-shadow border border-slate-100">
          <div className="text-xs font-semibold text-slate-500">Completed</div>
          <div className="text-3xl font-extrabold text-[#1D5FA8] mt-2 tabular-nums">
            {completedCount}
          </div>
          <div className="text-xs text-slate-500 mt-1">Verified & closed jobs</div>
        </div>
      </div>

      {/* My Bookings List */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 soft-shadow border border-slate-100 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-xl font-bold text-[#0F2A44]">My Bookings</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              All scheduled home services, health appointments, and tutoring sessions.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenExplore}
            className="text-xs font-bold text-[#1E7A3E] hover:underline cursor-pointer"
          >
            + Add New Booking
          </button>
        </div>

        <div className="space-y-4">
          {bookings.map((booking) => {
            const style = STATUS_STYLES[booking.status] || STATUS_STYLES.Pending;
            const StatusIcon = style.Icon;
            return (
              <div
                key={booking.id}
                className="p-5 rounded-2xl bg-[#F7FAF8] border border-slate-200/70 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-bold text-[#0F2A44] tabular-nums">
                      {booking.id}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-bold rounded-lg border ${style.chip}`}
                    >
                      <StatusIcon className="h-3.5 w-3.5" />
                      <span>{booking.status}</span>
                    </span>
                    <span className="text-xs text-slate-500">{booking.category}</span>
                  </div>

                  <h3 className="text-base font-bold text-[#0F2A44]">
                    {booking.serviceTitle} — {booking.providerName}
                  </h3>

                  <div className="text-xs text-slate-600 tabular-nums">
                    {booking.area} · {booking.date} · {booking.timeSlot}
                  </div>

                  {booking.notes && (
                    <p className="text-xs text-slate-500">{booking.notes}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 justify-between lg:justify-end">
                  <div className="text-start lg:text-end">
                    <div className="text-base font-extrabold text-[#1E7A3E] tabular-nums">
                      {formatPkr(booking.pricePkr)}
                    </div>
                    <div className="text-[11px] text-slate-500">PKR Estimate</div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenChat(booking.providerId || "prov-1")}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-[#1D5FA8] bg-white border border-slate-200 hover:bg-slate-50 rounded-xl cursor-pointer"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Chat</span>
                  </button>

                  {booking.status === "Pending" && (
                    <button
                      type="button"
                      onClick={() => onCancelBooking(booking.id)}
                      className="px-3.5 py-2 text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 hover:bg-rose-100 rounded-xl cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
