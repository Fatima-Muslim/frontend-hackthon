import { useEffect, useState } from "react";
import AdminDashboard from "./components/AdminDashboard.jsx";
import AuthScreen from "./components/AuthScreen.jsx";
import BillsPaymentHub from "./components/BillsPaymentHub.jsx";
import BookingModal from "./components/BookingModal.jsx";
import CategoriesSection from "./components/CategoriesSection.jsx";
import ChatBoard from "./components/ChatBoard.jsx";
import Footer from "./components/Footer.jsx";
import HeroSlider from "./components/HeroSlider.jsx";
import Navbar from "./components/Navbar.jsx";
import ProviderListing from "./components/ProviderListing.jsx";
import UserDashboard from "./components/UserDashboard.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { LanguageProvider, useLanguage } from "./context/LanguageContext.jsx";
import {
  ADMIN_BOOKINGS_SEED,
  INITIAL_BOOKINGS,
  INITIAL_CHAT_THREADS,
  INITIAL_NOTIFICATIONS,
  PROVIDERS_12,
} from "./data/sahulatData.js";

const BOOKINGS_STORAGE_KEY = "sahulat_bookings_v1";

function loadInitialBookings() {
  try {
    const raw = window.localStorage.getItem(BOOKINGS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Fallback to seeded bookings
  }
  return INITIAL_BOOKINGS;
}

function SahulatPlatform() {
  const { lang, setLanguage } = useLanguage();

  const [view, setView] = useState("explore");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProvider, setSelectedProvider] = useState(null);

  const [demoUser, setDemoUser] = useState({
    name: "Zainab Malik",
    email: "user@sahulat.pk",
    phone: "+92 300 4128890",
    city: "Lahore",
    role: "user",
  });

  const [bookings, setBookings] = useState(loadInitialBookings);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [chatThreads, setChatThreads] = useState(INITIAL_CHAT_THREADS);
  const [activeChatId, setActiveChatId] = useState("prov-1");

  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  const handleDemoLogin = (roleType) => {
    if (roleType === "admin") {
      setDemoUser({
        name: "Sahulat Admin",
        email: "admin@sahulat.pk",
        phone: "+92 300 0000001",
        city: "Islamabad",
        role: "admin",
      });
      setView("admin-dashboard");
    } else {
      setDemoUser({
        name: "Zainab Malik",
        email: "user@sahulat.pk",
        phone: "+92 300 4128890",
        city: "Lahore",
        role: "user",
      });
      setView("user-dashboard");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCustomAuth = async ({ mode, name, email, phone, role }) => {
    const resolvedName =
      mode === "signup" && name ? name : email.split("@")[0].replace(/[._]/g, " ");
    setDemoUser({
      name: resolvedName,
      email,
      phone: phone || "+92 300 1234567",
      city: "Lahore",
      role,
    });
    setView(role === "admin" ? "admin-dashboard" : "user-dashboard");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmitBooking = (payload) => {
    const newBooking = {
      id: `BKG-${Math.floor(2100 + Math.random() * 899)}`,
      ...payload,
      status: "Pending",
    };
    setBookings((prev) => [newBooking, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: `Booking ${newBooking.id} submitted`,
        body: `${newBooking.providerName} scheduled for ${newBooking.date} (${newBooking.timeSlot}).`,
        time: "Just now",
        unread: true,
      },
      ...prev,
    ]);
    return newBooking;
  };

  const handleCancelBooking = (bookingId) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: "Cancelled" } : b))
    );
  };

  const handleAdminStatusChange = (bookingId, status) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status } : b))
    );
  };

  const handleOpenChat = (providerId) => {
    if (!chatThreads[providerId]) {
      const found = PROVIDERS_12.find((p) => p.id === providerId);
      if (found) {
        setChatThreads((prev) => ({
          ...prev,
          [providerId]: {
            providerId: found.id,
            providerName: found.name,
            role: found.trade,
            online: found.online,
            avatarUrl:
              found.imageUrl || "/src/assets/images/hero_sahulat_pakistan_1796551314681.jpg",
            messages: [
              {
                id: `init-${Date.now()}`,
                sender: "provider",
                text: `Assalam-o-Alaikum! ${found.name} here. How can I help you today?`,
                time: "Now",
              },
            ],
          },
        }));
      }
    }
    setActiveChatId(providerId);
    setView("chat");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSendChatMessage = (providerId, text) => {
    const nowTime = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setChatThreads((prev) => {
      const target = prev[providerId];
      if (!target) return prev;
      return {
        ...prev,
        [providerId]: {
          ...target,
          messages: [
            ...target.messages,
            { id: `msg-${Date.now()}`, sender: "user", text, time: nowTime },
          ],
        },
      };
    });

    window.setTimeout(() => {
      setChatThreads((prev) => {
        const target = prev[providerId];
        if (!target) return prev;
        return {
          ...prev,
          [providerId]: {
            ...target,
            messages: [
              ...target.messages,
              {
                id: `rep-${Date.now()}`,
                sender: "provider",
                text: "Ji bilkul, noted! I will confirm timing shortly.",
                time: "Just now",
              },
            ],
          },
        };
      });
    }, 900);
  };

  const handleSlideAction = (cat) => {
    setActiveCategory(cat);
    const el = document.getElementById("providers-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const unreadCount = notifications.filter((n) => n.unread).length;

  const adminCombinedBookings = [
    ...bookings,
    ...ADMIN_BOOKINGS_SEED.filter(
      (seedItem) => !bookings.some((b) => b.id === seedItem.id)
    ),
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FAF8] text-[#0F2A44]">
      <Navbar
        activeView={view}
        onNavigate={(next) => {
          setView(next);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        user={demoUser}
        notifications={notifications}
        onMarkAllRead={() =>
          setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
        }
        onSignOut={() => {
          setDemoUser(null);
          setView("auth");
        }}
      />

      <main className="flex-1">
        {view === "auth" && (
          <AuthScreen
            onDemoLogin={handleDemoLogin}
            onCustomAuth={handleCustomAuth}
            onCancel={() => setView("explore")}
          />
        )}

        {view === "user-dashboard" && (
          <UserDashboard
            user={demoUser}
            bookings={bookings}
            unreadCount={unreadCount}
            onOpenExplore={() => setView("explore")}
            onOpenChat={handleOpenChat}
            onOpenNotifications={() =>
              setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
            }
            onCancelBooking={handleCancelBooking}
          />
        )}

        {view === "admin-dashboard" && (
          <AdminDashboard
            providers={PROVIDERS_12}
            bookings={adminCombinedBookings}
            onUpdateBookingStatus={handleAdminStatusChange}
            onExitAdmin={() => setView("explore")}
          />
        )}

        {view === "chat" && (
          <ChatBoard
            threads={chatThreads}
            activeThreadId={activeChatId}
            onSelectThread={setActiveChatId}
            onSendMessage={handleSendChatMessage}
            onClose={() => setView("explore")}
          />
        )}

        {view === "explore" && (
          <>
            <HeroSlider
              lang={lang}
              onChangeLang={setLanguage}
              onSlideAction={handleSlideAction}
            />

            <CategoriesSection
              lang={lang}
              activeCategory={activeCategory}
              onSelectCategory={(cat) => {
                setActiveCategory(cat);
                const el = document.getElementById("providers-section");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            />

            <ProviderListing
              lang={lang}
              providers={PROVIDERS_12}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              onBookProvider={setSelectedProvider}
              onChatProvider={handleOpenChat}
            />

            <BillsPaymentHub
              onRequireAuth={() => setView("auth")}
              onBillPaid={() => {}}
            />
          </>
        )}
      </main>

      <Footer />

      <BookingModal
        provider={selectedProvider}
        user={demoUser}
        onClose={() => setSelectedProvider(null)}
        onSubmitBooking={handleSubmitBooking}
        onGoToBookings={() => setView("user-dashboard")}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <SahulatPlatform />
      </AuthProvider>
    </LanguageProvider>
  );
}
