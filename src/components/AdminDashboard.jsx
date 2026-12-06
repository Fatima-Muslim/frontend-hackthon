import {
  Briefcase,
  CalendarCheck,
  CreditCard,
  LayoutDashboard,
  Menu,
  ShieldCheck,
  Star,
  Users,
  Wrench,
  X,
} from "lucide-react";
import { useState } from "react";
import {
  ADMIN_CATEGORY_SHARE,
  ADMIN_CHART_MONTHLY,
  ADMIN_PAYMENTS,
  ADMIN_REVIEWS,
  ADMIN_USERS,
  CATEGORIES_DATA,
} from "../data/sahulatData.js";
import { formatPkr } from "../i18n/translations.js";

const SIDEBAR_ITEMS = [
  { id: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { id: "providers", label: "Providers", Icon: Briefcase },
  { id: "users", label: "Users", Icon: Users },
  { id: "bookings", label: "Bookings", Icon: CalendarCheck },
  { id: "services", label: "Services", Icon: Wrench },
  { id: "payments", label: "Payments", Icon: CreditCard },
  { id: "reviews", label: "Reviews", Icon: Star },
];

const STATUS_CHIP = {
  Pending: "bg-amber-100 text-amber-800",
  Confirmed: "bg-emerald-100 text-emerald-800",
  Completed: "bg-sky-100 text-sky-800",
  Cancelled: "bg-rose-100 text-rose-800",
};

export default function AdminDashboard({
  providers,
  bookings,
  onUpdateBookingStatus,
  onExitAdmin,
}) {
  const [section, setSection] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const extraBookings = Math.max(0, bookings.length - 6);
  const totalBookingsStat = 45 + extraBookings;

  const pieGradient = (() => {
    let acc = 0;
    const stops = ADMIN_CATEGORY_SHARE.map((slice) => {
      const start = acc;
      acc += slice.percent;
      return `${slice.color} ${start}% ${acc}%`;
    });
    return `conic-gradient(${stops.join(", ")})`;
  })();

  const maxBookingsBar = Math.max(...ADMIN_CHART_MONTHLY.map((m) => m.bookings));

  return (
    <div className="min-h-[calc(100vh-4rem)] flex bg-[#F7FAF8]">
      {/* Dark Sidebar (#0F2A44) */}
      <aside
        className={`${
          sidebarOpen ? "fixed inset-y-0 start-0 z-50 w-64" : "hidden lg:flex lg:w-64"
        } bg-[#0F2A44] text-white flex-col justify-between shrink-0 p-5`}
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#FF7A29]">
                Sahulat Control
              </div>
              <div className="text-lg font-extrabold text-white">Admin Console</div>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 text-slate-300 hover:text-white cursor-pointer"
              aria-label="Close Sidebar"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="space-y-1.5">
            {SIDEBAR_ITEMS.map(({ id, label, Icon }) => {
              const active = section === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setSection(id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-sm font-semibold rounded-2xl transition-colors cursor-pointer ${
                    active
                      ? "bg-[#1E7A3E] text-white"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-white/10 space-y-3">
          <div className="text-xs text-slate-300">
            Signed in as <span className="font-semibold text-white">admin@sahulat.pk</span>
          </div>
          <button
            type="button"
            onClick={onExitAdmin}
            className="w-full py-2 text-xs font-bold text-[#0F2A44] bg-[#F3F8F4] hover:bg-white rounded-xl cursor-pointer"
          >
            View Storefront
          </button>
        </div>
      </aside>

      {/* Light Content Area */}
      <div className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-x-hidden">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 bg-white border border-slate-200 rounded-xl text-[#0F2A44] cursor-pointer"
              aria-label="Open Admin Menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-2xl font-extrabold text-[#0F2A44] capitalize">
                {section}
              </h1>
              <p className="text-xs text-slate-500">
                Sahulat Operations · Live Marketplace Telemetry
              </p>
            </div>
          </div>
        </div>

        {/* Top 4 KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="bg-white rounded-3xl p-5 soft-shadow border border-slate-100">
            <div className="text-xs font-semibold text-slate-500">Total Users</div>
            <div className="text-3xl font-extrabold text-[#0F2A44] mt-1.5 tabular-nums">
              128
            </div>
            <div className="text-xs font-semibold text-[#1E7A3E] mt-1">
              +14% this month
            </div>
          </div>

          <div className="bg-white rounded-3xl p-5 soft-shadow border border-slate-100">
            <div className="text-xs font-semibold text-slate-500">Providers</div>
            <div className="text-3xl font-extrabold text-[#1D5FA8] mt-1.5 tabular-nums">
              {providers.length}
            </div>
            <div className="text-xs font-semibold text-slate-500 mt-1">
              100% CNIC Verified
            </div>
          </div>

          <div className="bg-white rounded-3xl p-5 soft-shadow border border-slate-100">
            <div className="text-xs font-semibold text-slate-500">Bookings</div>
            <div className="text-3xl font-extrabold text-[#FF7A29] mt-1.5 tabular-nums">
              {totalBookingsStat}
            </div>
            <div className="text-xs font-semibold text-[#1E7A3E] mt-1">
              Across 4 major cities
            </div>
          </div>

          <div className="bg-white rounded-3xl p-5 soft-shadow border border-slate-100">
            <div className="text-xs font-semibold text-slate-500">Revenue</div>
            <div className="text-3xl font-extrabold text-[#1E7A3E] mt-1.5 tabular-nums">
              Rs. 245,000
            </div>
            <div className="text-xs font-semibold text-[#7C5CFF] mt-1">
              Raast, Easypaisa & Cash
            </div>
          </div>
        </div>

        {section === "dashboard" && (
          <>
            {/* Charts Row: Bar Chart + Pie Chart */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Bar Chart */}
              <div className="lg:col-span-7 bg-white rounded-3xl p-6 soft-shadow border border-slate-100 space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-bold text-[#0F2A44]">
                      Monthly Bookings & Revenue (PKR)
                    </h2>
                    <p className="text-xs text-slate-500">Jul – Dec 2026 Growth</p>
                  </div>
                  <span className="text-xs font-bold text-[#1E7A3E] tabular-nums">
                    Peak: 45 bookings
                  </span>
                </div>

                <div className="h-56 flex items-end justify-between gap-3 pt-4 border-b border-slate-100 pb-2">
                  {ADMIN_CHART_MONTHLY.map((item) => {
                    const heightPct = Math.round((item.bookings / maxBookingsBar) * 100);
                    return (
                      <div
                        key={item.month}
                        className="flex-1 flex flex-col items-center justify-end h-full gap-2"
                      >
                        <span className="text-[11px] font-bold text-[#0F2A44] tabular-nums">
                          {item.bookings}
                        </span>
                        <div className="w-full max-w-[44px] bg-[#F3F8F4] rounded-t-xl h-40 flex items-end overflow-hidden">
                          <div
                            className="w-full rounded-t-xl bg-gradient-to-t from-[#1E7A3E] to-[#1D5FA8] transition-all duration-300"
                            style={{ height: `${heightPct}%` }}
                            title={`${item.month}: ${item.bookings} bookings · Rs. ${item.revenueK}k`}
                          />
                        </div>
                        <span className="text-xs font-semibold text-slate-600">
                          {item.month}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Pie / Donut Chart */}
              <div className="lg:col-span-5 bg-white rounded-3xl p-6 soft-shadow border border-slate-100 space-y-5">
                <div>
                  <h2 className="text-base font-bold text-[#0F2A44]">
                    Bookings by Category
                  </h2>
                  <p className="text-xs text-slate-500">Distribution across 4 verticals</p>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <div
                    className="h-40 w-40 rounded-full shrink-0 relative flex items-center justify-center"
                    style={{ background: pieGradient }}
                    aria-label="Category share pie chart"
                  >
                    <div className="h-20 w-20 rounded-full bg-white flex flex-col items-center justify-center shadow-sm">
                      <span className="text-lg font-extrabold text-[#0F2A44] tabular-nums">
                        100%
                      </span>
                      <span className="text-[10px] text-slate-500">Share</span>
                    </div>
                  </div>

                  <div className="flex-1 w-full space-y-2.5">
                    {ADMIN_CATEGORY_SHARE.map((slice) => (
                      <div
                        key={slice.label}
                        className="flex items-center justify-between text-xs"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="h-3 w-3 rounded-sm shrink-0"
                            style={{ backgroundColor: slice.color }}
                          />
                          <span className="font-semibold text-[#0F2A44]">
                            {slice.label}
                          </span>
                        </div>
                        <span className="font-bold text-slate-700 tabular-nums">
                          {slice.percent}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Bookings Overview Table */}
            <div className="bg-white rounded-3xl p-6 soft-shadow border border-slate-100 space-y-4">
              <h2 className="text-base font-bold text-[#0F2A44]">
                Recent Marketplace Bookings
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-start text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 text-slate-500 text-xs">
                      <th className="py-2.5 pe-4 text-start font-semibold">Ref</th>
                      <th className="py-2.5 pe-4 text-start font-semibold">Customer</th>
                      <th className="py-2.5 pe-4 text-start font-semibold">Provider</th>
                      <th className="py-2.5 pe-4 text-start font-semibold">Area</th>
                      <th className="py-2.5 pe-4 text-start font-semibold">PKR</th>
                      <th className="py-2.5 text-start font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {bookings.slice(0, 6).map((b) => (
                      <tr key={b.id}>
                        <td className="py-3 pe-4 font-bold text-[#0F2A44] tabular-nums">
                          {b.id}
                        </td>
                        <td className="py-3 pe-4 text-slate-700">{b.customerName}</td>
                        <td className="py-3 pe-4 text-slate-700">{b.providerName}</td>
                        <td className="py-3 pe-4 text-slate-500">{b.area}</td>
                        <td className="py-3 pe-4 font-bold text-[#1E7A3E] tabular-nums">
                          {formatPkr(b.pricePkr)}
                        </td>
                        <td className="py-3">
                          <span
                            className={`px-2.5 py-1 text-xs font-bold rounded-lg ${
                              STATUS_CHIP[b.status] || "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {b.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {section === "providers" && (
          <div className="bg-white rounded-3xl p-6 soft-shadow border border-slate-100 overflow-x-auto">
            <table className="w-full text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-slate-500 text-xs">
                  <th className="py-2.5 pe-4 text-start">Provider</th>
                  <th className="py-2.5 pe-4 text-start">Category</th>
                  <th className="py-2.5 pe-4 text-start">Area</th>
                  <th className="py-2.5 pe-4 text-start">Rating</th>
                  <th className="py-2.5 pe-4 text-start">Price</th>
                  <th className="py-2.5 text-start">Verification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {providers.map((p) => (
                  <tr key={p.id}>
                    <td className="py-3 pe-4 font-bold text-[#0F2A44]">
                      {p.name}
                      <div className="text-xs font-normal text-slate-500">{p.trade}</div>
                    </td>
                    <td className="py-3 pe-4 text-slate-700">{p.category}</td>
                    <td className="py-3 pe-4 text-slate-600">{p.area}</td>
                    <td className="py-3 pe-4 font-bold tabular-nums">{p.rating} ★</td>
                    <td className="py-3 pe-4 font-bold text-[#1E7A3E] tabular-nums">
                      {formatPkr(p.pricePkr)}
                    </td>
                    <td className="py-3">
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1E7A3E]">
                        <ShieldCheck className="h-4 w-4" />
                        Verified
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {section === "users" && (
          <div className="bg-white rounded-3xl p-6 soft-shadow border border-slate-100 overflow-x-auto">
            <table className="w-full text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-slate-500 text-xs">
                  <th className="py-2.5 pe-4 text-start">User ID</th>
                  <th className="py-2.5 pe-4 text-start">Name</th>
                  <th className="py-2.5 pe-4 text-start">Email</th>
                  <th className="py-2.5 pe-4 text-start">City</th>
                  <th className="py-2.5 pe-4 text-start">Bookings</th>
                  <th className="py-2.5 text-start">Total Spent</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ADMIN_USERS.map((u) => (
                  <tr key={u.id}>
                    <td className="py-3 pe-4 font-bold text-[#0F2A44] tabular-nums">{u.id}</td>
                    <td className="py-3 pe-4 font-semibold text-slate-800">{u.name}</td>
                    <td className="py-3 pe-4 text-slate-600">{u.email}</td>
                    <td className="py-3 pe-4 text-slate-600">{u.city}</td>
                    <td className="py-3 pe-4 tabular-nums font-semibold">{u.bookings}</td>
                    <td className="py-3 font-bold text-[#1E7A3E] tabular-nums">
                      {formatPkr(u.spentPkr)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {section === "bookings" && (
          <div className="bg-white rounded-3xl p-6 soft-shadow border border-slate-100 overflow-x-auto">
            <table className="w-full text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-slate-500 text-xs">
                  <th className="py-2.5 pe-4 text-start">Booking</th>
                  <th className="py-2.5 pe-4 text-start">Customer</th>
                  <th className="py-2.5 pe-4 text-start">Service</th>
                  <th className="py-2.5 pe-4 text-start">Date & Slot</th>
                  <th className="py-2.5 pe-4 text-start">Amount</th>
                  <th className="py-2.5 text-start">Update Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {bookings.map((b) => (
                  <tr key={b.id}>
                    <td className="py-3 pe-4 font-bold text-[#0F2A44] tabular-nums">{b.id}</td>
                    <td className="py-3 pe-4 text-slate-700">{b.customerName}</td>
                    <td className="py-3 pe-4 text-slate-700">{b.serviceTitle}</td>
                    <td className="py-3 pe-4 text-slate-500 tabular-nums">
                      {b.date} · {b.timeSlot}
                    </td>
                    <td className="py-3 pe-4 font-bold text-[#1E7A3E] tabular-nums">
                      {formatPkr(b.pricePkr)}
                    </td>
                    <td className="py-3">
                      <select
                        value={b.status}
                        onChange={(e) => onUpdateBookingStatus(b.id, e.target.value)}
                        className="px-2.5 py-1.5 text-xs font-bold rounded-xl border border-slate-200 bg-[#F7FAF8] cursor-pointer"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {section === "services" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CATEGORIES_DATA.map((cat) => (
              <div
                key={cat.id}
                className="bg-white rounded-3xl p-6 soft-shadow border border-slate-100 flex items-center gap-5"
              >
                <img
                  src={cat.imageUrl}
                  alt={cat.titleEn}
                  referrerPolicy="no-referrer"
                  className="h-20 w-24 rounded-2xl object-cover shrink-0"
                />
                <div className="space-y-1">
                  <div className="text-base font-bold text-[#0F2A44]">{cat.titleEn}</div>
                  <div className="text-xs text-slate-500">{cat.subtitleEn}</div>
                  <div className="text-xs font-bold text-[#1E7A3E] tabular-nums">
                    {cat.count} Active Listings
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {section === "payments" && (
          <div className="bg-white rounded-3xl p-6 soft-shadow border border-slate-100 overflow-x-auto">
            <table className="w-full text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-slate-500 text-xs">
                  <th className="py-2.5 pe-4 text-start">Txn ID</th>
                  <th className="py-2.5 pe-4 text-start">User</th>
                  <th className="py-2.5 pe-4 text-start">Method</th>
                  <th className="py-2.5 pe-4 text-start">Service</th>
                  <th className="py-2.5 pe-4 text-start">Amount</th>
                  <th className="py-2.5 text-start">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ADMIN_PAYMENTS.map((p) => (
                  <tr key={p.id}>
                    <td className="py-3 pe-4 font-bold text-[#0F2A44] tabular-nums">{p.id}</td>
                    <td className="py-3 pe-4 text-slate-700">{p.user}</td>
                    <td className="py-3 pe-4 text-slate-600">{p.method}</td>
                    <td className="py-3 pe-4 text-slate-600">{p.service}</td>
                    <td className="py-3 pe-4 font-bold text-[#1E7A3E] tabular-nums">
                      {formatPkr(p.amountPkr)}
                    </td>
                    <td className="py-3">
                      <span
                        className={`px-2.5 py-1 text-xs font-bold rounded-lg ${
                          p.status === "Settled"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {section === "reviews" && (
          <div className="bg-white rounded-3xl p-6 soft-shadow border border-slate-100 divide-y divide-slate-100">
            {ADMIN_REVIEWS.map((r) => (
              <div key={r.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-bold text-[#0F2A44]">
                    {r.user} → {r.provider}
                  </div>
                  <p className="text-xs text-slate-600 mt-1">{r.comment}</p>
                </div>
                <div className="text-xs font-bold text-amber-600 tabular-nums shrink-0">
                  {r.rating}.0 ★ · {r.date}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
