import { ArrowRight, Lock, Mail, Phone, ShieldCheck, User, UserCheck } from "lucide-react";
import { useState } from "react";

const AUTH_IMAGE = "/src/assets/images/hero_sahulat_pakistan_1796551314681.jpg";

export default function AuthScreen({ onDemoLogin, onCustomAuth, onCancel }) {
  const [tab, setTab] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("+92 300 ");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (tab === "signup" && name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setSubmitting(true);
    try {
      await onCustomAuth({
        mode: tab,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        password,
        role,
      });
    } catch (err) {
      setError(err.message || "Authentication failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="min-h-[calc(100vh-4rem)] bg-[#F7FAF8] py-8 sm:py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-5xl w-full bg-white rounded-3xl soft-shadow border border-[#0F2A44]/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Visual Panel */}
        <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[600px] bg-[#0F2A44]">
          <img
            src={AUTH_IMAGE}
            alt="Sahulat verified Pakistani professional"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F2A44] via-[#0F2A44]/40 to-transparent p-7 flex flex-col justify-end text-white">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#A7F3D0] mb-2">
              <ShieldCheck className="h-4 w-4" />
              <span>CNIC Verified Pakistani Professionals</span>
            </div>
            <h2 className="text-2xl font-bold leading-snug">
              Home services, health, bills & tutors in one trusted place.
            </h2>
            <p className="text-sm text-slate-200 mt-2">
              Instant PKR checkout, live chat, and transparent scheduling across Pakistan.
            </p>
          </div>
        </div>

        {/* Right Form & Demo Boxes */}
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div className="inline-flex p-1 bg-[#F3F8F4] rounded-2xl border border-[#1E7A3E]/15">
              <button
                type="button"
                onClick={() => {
                  setTab("login");
                  setError("");
                }}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer ${
                  tab === "login"
                    ? "bg-[#1E7A3E] text-white"
                    : "text-[#0F2A44] hover:bg-white/70"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setTab("signup");
                  setError("");
                }}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer ${
                  tab === "signup"
                    ? "bg-[#1E7A3E] text-white"
                    : "text-[#0F2A44] hover:bg-white/70"
                }`}
              >
                Sign Up
              </button>
            </div>

            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="text-xs font-semibold text-[#1D5FA8] hover:underline cursor-pointer"
              >
                Back to Home
              </button>
            )}
          </div>

          {/* Required Instruction + 2 Clickable Demo Boxes */}
          <div className="space-y-3">
            <p className="text-sm font-bold text-[#0F2A44]">
              Demo ke liye neeche click karein
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* 1. ADMIN DEMO BOX */}
              <button
                type="button"
                onClick={() => onDemoLogin("admin")}
                className="text-start p-4 rounded-2xl bg-[#0F2A44] text-white hover:bg-[#173a5c] transition-all soft-shadow cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold tracking-wide text-[#FF7A29]">
                    1. ADMIN DEMO BOX
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-300 group-hover:translate-x-0.5 transition-transform" />
                </div>
                <div className="text-xs text-slate-200 tabular-nums">
                  Email: <span className="font-semibold text-white">admin@sahulat.pk</span>
                </div>
                <div className="text-xs text-slate-200 tabular-nums">
                  Password: <span className="font-semibold text-white">admin123</span>
                </div>
                <div className="text-[11px] text-[#A7F3D0] mt-2 font-medium">
                  Click to open Admin Dashboard
                </div>
              </button>

              {/* 2. USER DEMO BOX */}
              <button
                type="button"
                onClick={() => onDemoLogin("user")}
                className="text-start p-4 rounded-2xl bg-[#F3F8F4] border border-[#1E7A3E]/25 text-[#0F2A44] hover:bg-[#e5f2e8] transition-all soft-shadow cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold tracking-wide text-[#1E7A3E]">
                    2. USER DEMO BOX
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#1E7A3E] group-hover:translate-x-0.5 transition-transform" />
                </div>
                <div className="text-xs text-slate-600 tabular-nums">
                  Email: <span className="font-semibold text-[#0F2A44]">user@sahulat.pk</span>
                </div>
                <div className="text-xs text-slate-600 tabular-nums">
                  Password: <span className="font-semibold text-[#0F2A44]">user123</span>
                </div>
                <div className="text-[11px] text-[#1D5FA8] mt-2 font-semibold">
                  Click to open User Dashboard
                </div>
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 pt-2 border-t border-slate-100">
            {tab === "signup" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#0F2A44] mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="h-4 w-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Zainab Malik"
                      className="w-full ps-9 pe-3 py-2.5 text-sm bg-[#F7FAF8] border border-slate-200 rounded-xl focus:outline-none focus:border-[#1E7A3E]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F2A44] mb-1">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="h-4 w-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full ps-9 pe-3 py-2.5 text-sm bg-[#F7FAF8] border border-slate-200 rounded-xl tabular-nums focus:outline-none focus:border-[#1E7A3E]"
                    />
                  </div>
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#0F2A44] mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="h-4 w-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@sahulat.pk"
                  className="w-full ps-9 pe-3 py-2.5 text-sm bg-[#F7FAF8] border border-slate-200 rounded-xl focus:outline-none focus:border-[#1E7A3E]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className={tab === "login" ? "sm:col-span-2" : ""}>
                <label className="block text-xs font-semibold text-[#0F2A44] mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="h-4 w-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••"
                    className="w-full ps-9 pe-3 py-2.5 text-sm bg-[#F7FAF8] border border-slate-200 rounded-xl focus:outline-none focus:border-[#1E7A3E]"
                  />
                </div>
              </div>

              {tab === "signup" && (
                <div>
                  <label className="block text-xs font-semibold text-[#0F2A44] mb-1">
                    Role
                  </label>
                  <div className="relative">
                    <UserCheck className="h-4 w-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3" />
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full ps-9 pe-3 py-2.5 text-sm bg-[#F7FAF8] border border-slate-200 rounded-xl focus:outline-none focus:border-[#1E7A3E]"
                    >
                      <option value="user">User (Book Services)</option>
                      <option value="provider">Provider (Offer Services)</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 text-sm font-bold text-white bg-[#1E7A3E] hover:bg-[#176231] rounded-2xl transition-colors cursor-pointer"
            >
              {submitting
                ? "Please wait..."
                : tab === "login"
                ? "Sign In to Account"
                : "Create Account"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
