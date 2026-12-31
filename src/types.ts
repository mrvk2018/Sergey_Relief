export type ServiceId =
  | "free-back-check"
  | "sports-massage"
  | "recovery-full-body";

export const SERVICES: Record<
  ServiceId,
  { label: string; short: string }
> = {
  "free-back-check": {
    label: "Бесплатный осмотр спины",
    short: "Осмотр спины",
  },
  "sports-massage": {
    label: "Спортивный массаж",
    short: "Спортивный",
  },
  "recovery-full-body": {
    label: "Восстановительный массаж всего тела",
    short: "Восстановительный",
  },
};

export const TIME_SLOTS = ["10:00", "12:00", "14:00", "16:00", "18:00"] as const;
export type TimeSlot = (typeof TIME_SLOTS)[number];

export type BookingStatus = "pending" | "confirmed" | "cancelled";

export interface Booking {
  id: string;
  date: string;
  time: TimeSlot;
  service: ServiceId;
  name: string;
  contact: string;
  status: BookingStatus;
  createdAt: string;
  deletedAt?: string;
  utmSource?: string;
}

export interface ChatMessage {
  id: string;
  from: "guest" | "master";
  text: string;
  createdAt: string;
  read: boolean;
}

export interface SiteSettings {
  businessNameRu: string;
  businessNameKo: string;
  representative: string;
  regNumber: string;
  certNumber: string;
  phone: string;
  address: string;
  tiktok: string;
  instagram: string;
  facebook: string;
  kakaoMap: string;
  naverMap: string;
  addressForTaxi: string;
}

export interface UtmStats {
  tiktok: { visits: number; bookings: number };
  instagram: { visits: number; bookings: number };
  facebook: { visits: number; bookings: number };
  other: { visits: number; bookings: number };
}

export type AdminRole = "master" | "super" | null;

export type BackZoneId = "neck-shoulders" | "scapula" | "lower-back" | "legs-calves";