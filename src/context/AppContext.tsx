import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { loadJson, saveJson } from "../lib/storage";
import type {
  AdminRole,
  Booking,
  ChatMessage,
  SiteSettings,
  TimeSlot,
  UtmStats,
} from "../types";
import { TIME_SLOTS } from "../types";

const defaultSettings: SiteSettings = {
  businessNameRu: "Студия оздоровительного массажа Сергея Кима",
  businessNameKo: "힐링 스포츠마사지 스튜디오",
  representative: "KIM SERGEI (Ким Сергей Владимирович)",
  regNumber: "000-00-00000",
  certNumber: "제 11567 호 (사단법인 한국건강관리사자격협회)",
  phone: "010-0000-0000",
  address: "대한민국 인천광역시 연수구 (открытие в январе 2027)",
  tiktok: "https://www.tiktok.com/@kimsergei",
  instagram: "https://www.instagram.com/kimsergei",
  facebook: "https://www.facebook.com/kimsergei",
  kakaoMap: "https://map.kakao.com/",
  naverMap: "https://map.naver.com/",
  addressForTaxi: "인천광역시 연수구",
};

const defaultUtm: UtmStats = {
  tiktok: { visits: 0, bookings: 0 },
  instagram: { visits: 0, bookings: 0 },
  facebook: { visits: 0, bookings: 0 },
  other: { visits: 0, bookings: 0 },
};

type ScheduleMap = Record<string, Partial<Record<TimeSlot, boolean>>>;

interface AppState {
  theme: "day" | "spa";
  setTheme: (t: "day" | "spa") => void;
  thanksCount: number;
  incrementThanks: () => void;
  telegramUser: { name: string; avatar?: string } | null;
  loginTelegramDemo: () => void;
  bookings: Booking[];
  addBooking: (b: Omit<Booking, "id" | "createdAt" | "status" | "deletedAt">) => void;
  updateBookingStatus: (id: string, status: Booking["status"]) => void;
  softDeleteBooking: (id: string) => void;
  schedule: ScheduleMap;
  closedDays: string[];
  toggleDayClosed: (date: string) => void;
  toggleSlot: (date: string, slot: TimeSlot, enabled: boolean) => void;
  isSlotAvailable: (date: string, slot: TimeSlot) => boolean;
  isDayClosed: (date: string) => boolean;
  messages: ChatMessage[];
  sendGuestMessage: (text: string) => void;
  sendMasterReply: (text: string) => void;
  settings: SiteSettings;
  updateSettings: (s: Partial<SiteSettings>) => void;
  utm: UtmStats;
  currentUtmSource: string | null;
  adminRole: AdminRole;
  setAdminRole: (r: AdminRole) => void;
  allBookingsIncludingDeleted: Booking[];
}

const AppContext = createContext<AppState | null>(null);

function normalizeUtmKey(source: string): keyof UtmStats {
  const s = source.toLowerCase();
  if (s.includes("tiktok")) return "tiktok";
  if (s.includes("instagram")) return "instagram";
  if (s.includes("facebook")) return "facebook";
  return "other";
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<"day" | "spa">(() =>
    loadJson("theme", "day"),
  );
  const [thanksCount, setThanksCount] = useState(() =>
    loadJson("thanks", 24),
  );
  const [telegramUser, setTelegramUser] = useState<{
    name: string;
    avatar?: string;
  } | null>(() => loadJson("telegramUser", null));
  const [bookings, setBookings] = useState<Booking[]>(() =>
    loadJson("bookings", []),
  );
  const [schedule, setSchedule] = useState<ScheduleMap>(() =>
    loadJson("schedule", {}),
  );
  const [closedDays, setClosedDays] = useState<string[]>(() =>
    loadJson("closedDays", []),
  );
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    loadJson("messages", []),
  );
  const [settings, setSettings] = useState<SiteSettings>(() =>
    loadJson("settings", defaultSettings),
  );
  const [utm, setUtm] = useState<UtmStats>(() => loadJson("utm", defaultUtm));
  const [currentUtmSource, setCurrentUtmSource] = useState<string | null>(
    () => loadJson("currentUtm", null),
  );
  const [adminRole, setAdminRole] = useState<AdminRole>(null);

  useEffect(() => {
    saveJson("theme", theme);
    document.documentElement.classList.remove("theme-day", "theme-spa");
    document.documentElement.classList.add(
      theme === "day" ? "theme-day" : "theme-spa",
    );
  }, [theme]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const src = params.get("utm_source");
    if (src) {
      setCurrentUtmSource(src);
      saveJson("currentUtm", src);
      setUtm((prev) => {
        const key = normalizeUtmKey(src);
        const next = {
          ...prev,
          [key]: { ...prev[key], visits: prev[key].visits + 1 },
        };
        saveJson("utm", next);
        return next;
      });
    }
  }, []);

  const setTheme = useCallback((t: "day" | "spa") => setThemeState(t), []);

  const incrementThanks = useCallback(() => {
    setThanksCount((c) => {
      const next = c + 1;
      saveJson("thanks", next);
      return next;
    });
  }, []);

  const loginTelegramDemo = useCallback(() => {
    const user = { name: "Гость из Telegram", avatar: undefined };
    setTelegramUser(user);
    saveJson("telegramUser", user);
  }, []);

  const addBooking = useCallback(
    (b: Omit<Booking, "id" | "createdAt" | "status" | "deletedAt">) => {
      const booking: Booking = {
        ...b,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        status: "pending",
        utmSource: currentUtmSource ?? undefined,
      };
      setBookings((prev) => {
        const next = [...prev, booking];
        saveJson("bookings", next);
        return next;
      });
      if (currentUtmSource) {
        setUtm((prev) => {
          const key = normalizeUtmKey(currentUtmSource);
          const next = {
            ...prev,
            [key]: { ...prev[key], bookings: prev[key].bookings + 1 },
          };
          saveJson("utm", next);
          return next;
        });
      }
    },
    [currentUtmSource],
  );

  const updateBookingStatus = useCallback((id: string, status: Booking["status"]) => {
    setBookings((prev) => {
      const next = prev.map((b) => (b.id === id ? { ...b, status } : b));
      saveJson("bookings", next);
      return next;
    });
  }, []);

  const softDeleteBooking = useCallback((id: string) => {
    setBookings((prev) => {
      const next = prev.map((b) =>
        b.id === id ? { ...b, deletedAt: new Date().toISOString() } : b,
      );
      saveJson("bookings", next);
      return next;
    });
  }, []);

  const toggleDayClosed = useCallback((date: string) => {
    setClosedDays((prev) => {
      const next = prev.includes(date)
        ? prev.filter((d) => d !== date)
        : [...prev, date];
      saveJson("closedDays", next);
      return next;
    });
  }, []);

  const toggleSlot = useCallback(
    (date: string, slot: TimeSlot, enabled: boolean) => {
      setSchedule((prev) => {
        const day = { ...(prev[date] ?? {}) };
        if (enabled) delete day[slot];
        else day[slot] = false;
        const next = { ...prev, [date]: day };
        saveJson("schedule", next);
        return next;
      });
    },
    [],
  );

  const isDayClosed = useCallback(
    (date: string) => closedDays.includes(date),
    [closedDays],
  );

  const isSlotAvailable = useCallback(
    (date: string, slot: TimeSlot) => {
      if (closedDays.includes(date)) return false;
      if (schedule[date]?.[slot] === false) return false;
      const taken = bookings.some(
        (b) =>
          !b.deletedAt &&
          b.status !== "cancelled" &&
          b.date === date &&
          b.time === slot,
      );
      return !taken;
    },
    [bookings, closedDays, schedule],
  );

  const sendGuestMessage = useCallback((text: string) => {
    const msg: ChatMessage = {
      id: crypto.randomUUID(),
      from: "guest",
      text,
      createdAt: new Date().toISOString(),
      read: false,
    };
    setMessages((prev) => {
      const next = [...prev, msg];
      saveJson("messages", next);
      return next;
    });
  }, []);

  const sendMasterReply = useCallback((text: string) => {
    const msg: ChatMessage = {
      id: crypto.randomUUID(),
      from: "master",
      text,
      createdAt: new Date().toISOString(),
      read: true,
    };
    setMessages((prev) => {
      const next = [...prev, msg];
      saveJson("messages", next);
      return next;
    });
  }, []);

  const updateSettings = useCallback((partial: Partial<SiteSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...partial };
      saveJson("settings", next);
      return next;
    });
  }, []);

  const activeBookings = useMemo(
    () => bookings.filter((b) => !b.deletedAt),
    [bookings],
  );

  const value = useMemo<AppState>(
    () => ({
      theme,
      setTheme,
      thanksCount,
      incrementThanks,
      telegramUser,
      loginTelegramDemo,
      bookings: activeBookings,
      addBooking,
      updateBookingStatus,
      softDeleteBooking,
      schedule,
      closedDays,
      toggleDayClosed,
      toggleSlot,
      isSlotAvailable,
      isDayClosed,
      messages,
      sendGuestMessage,
      sendMasterReply,
      settings,
      updateSettings,
      utm,
      currentUtmSource,
      adminRole,
      setAdminRole,
      allBookingsIncludingDeleted: bookings,
    }),
    [
      theme,
      setTheme,
      thanksCount,
      incrementThanks,
      telegramUser,
      loginTelegramDemo,
      activeBookings,
      addBooking,
      updateBookingStatus,
      softDeleteBooking,
      schedule,
      closedDays,
      toggleDayClosed,
      toggleSlot,
      isSlotAvailable,
      isDayClosed,
      messages,
      sendGuestMessage,
      sendMasterReply,
      settings,
      updateSettings,
      utm,
      currentUtmSource,
      adminRole,
      bookings,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp outside provider");
  return ctx;
}

export { TIME_SLOTS, defaultSettings };