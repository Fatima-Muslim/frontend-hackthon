import { Bell, Check, Menu, X } from "lucide-react";
import { useState } from "react";
import SahulatLogo from "./SahulatLogo.jsx";

export default function Navbar({
  activeView,
  onNavigate,
  user,
  notifications,
  onMarkAllRead,
  onSignOut,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const navLinks = [
    { id: "explore", label: "Explore" },
    { id: "user-dashboard", label: "My Bookings" },
    { id: "chat", label: "Chat" },
    { id: "admin-dashboard", label: "Admin" },
  ];

  const handleNav = (id) => {
    setMobileOpen(false);
    setNotifOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 glass-surface border-b border-[#0F2A44]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav("explore")}
          className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-[#0F2A44] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <SahulatLogo className="h-8 w-8 shrink-0" />
          <span>Sahulat</span>
        </button>

        {/* Zone 2: Concise Single-Line Nav Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#0F2A44]/75">
          {navLinks.map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? "text-[#1E7A3E] underline underline-offset-8 decoration-2"
                    : "hover:text-[#0F2A44]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Notification Bell + Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Notification Bell with Red Dot & Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              className="relative inline-flex items-center justify-center h-10 w-10 rounded-2xl bg-[#F3F8F4] hover:bg-[#e4f0e7] text-[#0F2A44] border border-[#1E7A3E]/15 transition-colors cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span
                  aria-label={`${unreadCount} unread notifications`}
                  className="absolute top-2 end-2 h-2.5 w-2.5 rounded-full bg-rose-500 ring-2 ring-white"
                />
              )}
            </button>

            {notifOpen && (
              <div className="absolute end-0 mt-2 w-80 bg-white rounded-3xl soft-shadow border border-slate-200 p-4 z-50 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <span className="text-sm font-bold text-[#0F2A44]">
                    Notifications ({unreadCount})
                  </span>
                  <button
                    type="button"
                    onClick={onMarkAllRead}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#1E7A3E] hover:underline cursor-pointer"
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>Mark all read</span>
                  </button>
                </div>

                <div className="space-y-2.5 max-h-72 overflow-y-auto">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`p-3 rounded-2xl text-xs space-y-1 ${
                        n.unread ? "bg-[#F3F8F4]" : "bg-[#F7FAF8]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[#0F2A44]">{n.title}</span>
                        <span className="text-[10px] text-slate-400 shrink-0">
                          {n.time}
                        </span>
                      </div>
                      <p className="text-slate-600 leading-relaxed">{n.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {user ? (
            <button
              type="button"
              onClick={onSignOut}
              className="hidden md:inline-flex items-center px-4 py-2 text-xs font-bold text-[#0F2A44] bg-[#F3F8F4] hover:bg-[#e4f0e7] border border-[#1E7A3E]/20 rounded-2xl whitespace-nowrap shrink-0 cursor-pointer"
            >
              {user.name.split(" ")[0]} · Sign Out
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleNav("auth")}
              className="hidden md:inline-flex items-center px-5 py-2.5 text-xs font-bold text-white bg-[#1E7A3E] hover:bg-[#176231] rounded-2xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sign In
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-2xl border border-slate-200 bg-white text-[#0F2A44] cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          {navLinks.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="block w-full text-start px-3.5 py-2.5 text-sm font-semibold text-[#0F2A44] hover:bg-[#F3F8F4] rounded-2xl cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 border-t border-slate-100">
            {user ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onSignOut();
                }}
                className="w-full py-2.5 text-sm font-bold text-[#0F2A44] bg-[#F3F8F4] rounded-2xl cursor-pointer"
              >
                {user.name} · Sign Out
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleNav("auth")}
                className="w-full py-2.5 text-sm font-bold text-white bg-[#1E7A3E] rounded-2xl cursor-pointer"
              >
                Sign In / Demo Login
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
