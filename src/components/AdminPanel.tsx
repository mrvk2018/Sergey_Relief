import {
  BarChart3,
  Calendar,
  ClipboardList,
  LogOut,
  MessageSquare,
  Settings,
  Wallet,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useApp } from "../context/AppContext";
import { SERVICES, TIME_SLOTS, type Booking, type SiteSettings } from "../types";
import { Modal } from "./ui/Modal";

type TabId =
  | "bookings"
  | "schedule"
  | "chat"
  | "utm"
  | "audit"
  | "settings";

const settingsFields: { key: keyof SiteSettings; label: string }[] = [
  { key: "businessNameRu", label: "Наименование (RU)" },
  { key: "businessNameKo", label: "상호 (KO)" },
  { key: "representative", label: "대표자" },
  { key: "regNumber", label: "사업자등록번호" },
  { key: "certNumber", label: "자격증번호" },
  { key: "phone", label: "Телефон" },
  { key: "address", label: "Адрес" },
  { key: "addressForTaxi", label: "Адрес для такси" },
  { key: "tiktok", label: "TikTok URL" },
  { key: "instagram", label: "Instagram URL" },
  { key: "facebook", label: "Facebook URL" },
  { key: "kakaoMap", label: "Kakao Map URL" },
  { key: "naverMap", label: "Naver Map URL" },
];

export function AdminPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const app = useApp();
  const isSuper = app.adminRole === "super";
  const [tab, setTab] = useState<TabId>("bookings");
  const [scheduleDate, setScheduleDate] = useState(
    () => new Date().toISOString().slice(0, 10),
  );
  const [reply, setReply] = useState("");
  const [draft, setDraft] = useState<SiteSettings>(app.settings);

  const tabs: { id: TabId; label: string; icon: typeof Calendar; superOnly?: boolean }[] = [
    { id: "bookings", label: "Записи", icon: ClipboardList },
    { id: "schedule", label: "Расписание", icon: Calendar },
    { id: "chat", label: "Сообщения", icon: MessageSquare },
    { id: "utm", label: "UTM", icon: BarChart3, superOnly: true },
    { id: "audit", label: "Аудит / B2B", icon: Wallet, superOnly: true },
    { id: "settings", label: "Реквизиты", icon: Settings, superOnly: true },
  ];

  const visibleTabs = tabs.filter((t) => !t.superOnly || isSuper);

  const confirmedCount = useMemo(
    () =>
      app.allBookingsIncludingDeleted.filter(
        (b) => b.status === "confirmed" && !b.deletedAt,
      ).length,
    [app.allBookingsIncludingDeleted],
  );

  const commission = confirmedCount * 15000;

  const logout = () => {
    app.setAdminRole(null);
    onClose();
  };

  const saveSettings = () => {
    app.updateSettings(draft);
  };

  const sendReply = () => {
    if (!reply.trim()) return;
    app.sendMasterReply(reply.trim());
    setReply("");
  };

  const utmRows = [
    { name: "TikTok", data: app.utm.tiktok },
    { name: "Instagram", data: app.utm.instagram },
    { name: "Facebook", data: app.utm.facebook },
    { name: "Другое", data: app.utm.other },
  ];

  return (
    <Modal open={open} onClose={onClose} title={`Админ · ${isSuper ? "Super" : "Мастер"}`} wide>
      <PanelTabs visibleTabs={visibleTabs} tab={tab} setTab={setTab} logout={logout} />
      {tab === "bookings" && <BookingsTab />}
      {tab === "schedule" && (
        <ScheduleTab
          scheduleDate={scheduleDate}
          setScheduleDate={setScheduleDate}
        />
      )}
      {tab === "chat" && (
        <ChatTab reply={reply} setReply={setReply} sendReply={sendReply} />
      )}
      {tab === "utm" && isSuper && <UtmTab rows={utmRows} />}
      {tab === "audit" && isSuper && (
        <AuditTab
          allBookings={app.allBookingsIncludingDeleted}
          confirmedCount={confirmedCount}
          commission={commission}
        />
      )}
      {tab === "settings" && isSuper && (
        <SettingsTab draft={draft} setDraft={setDraft} saveSettings={saveSettings} />
      )}
    </Modal>
  );
}

function PanelTabs({
  visibleTabs,
  tab,
  setTab,
  logout,
}: {
  visibleTabs: { id: TabId; label: string; icon: typeof Calendar }[];
  tab: TabId;
  setTab: (t: TabId) => void;
  logout: () => void;
}) {
  return (
    <div className="mb-4 flex flex-wrap gap-2 border-b border-[#1E5646]/10 pb-3 theme-spa:border-[#C8A252]/15">
      {visibleTabs.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => setTab(id)}
          className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium ${
            tab === id
              ? "bg-[#1E5646] text-white theme-spa:bg-[#C8A252] theme-spa:text-[#1a1208]"
              : "bg-[#1E5646]/10 text-[#1E5646] theme-spa:bg-[#C8A252]/15 theme-spa:text-[#E8EBE9]"
          }`}
        >
          <Icon size={14} />
          {label}
        </button>
      ))}
      <button
        type="button"
        onClick={logout}
        className="ml-auto flex items-center gap-1 rounded-full px-3 py-1.5 text-xs text-red-600"
      >
        <LogOut size={14} />
        Выйти
      </button>
    </div>
  );
}

function BookingsTab() {
  const app = useApp();

  return (
    <div className="max-h-[50vh] space-y-3 overflow-y-auto">
      {app.bookings.length === 0 && (
        <p className="text-sm opacity-70">Записей пока нет</p>
      )}
      {app.bookings
        .slice()
        .sort((a, b) => `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`))
        .map((b) => (
          <div
            key={b.id}
            className="rounded-2xl border border-[#1E5646]/15 p-3 text-sm theme-spa:border-[#C8A252]/20"
          >
            <p className="font-semibold">
              {b.date} · {b.time} — {b.name}
            </p>
            <p className="text-xs opacity-75">
              {SERVICES[b.service].label} · {b.contact} · {b.status}
              {b.utmSource ? ` · utm: ${b.utmSource}` : ""}
            </p>
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                onClick={() => app.updateBookingStatus(b.id, "confirmed")}
                className="rounded-full bg-emerald-600 px-3 py-1 text-xs text-white"
              >
                Подтвердить визит
              </button>
              <button
                type="button"
                onClick={() => app.updateBookingStatus(b.id, "cancelled")}
                className="rounded-full bg-amber-600 px-3 py-1 text-xs text-white"
              >
                Отменить
              </button>
              <button
                type="button"
                onClick={() => app.softDeleteBooking(b.id)}
                className="rounded-full bg-red-600/80 px-3 py-1 text-xs text-white"
              >
                Удалить (soft)
              </button>
            </div>
          </div>
        ))}
    </div>
  );
}

function ScheduleTab({
  scheduleDate,
  setScheduleDate,
}: {
  scheduleDate: string;
  setScheduleDate: (d: string) => void;
}) {
  const app = useApp();
  const dayClosed = app.isDayClosed(scheduleDate);

  return (
    <div className="space-y-4">
      <input
        type="date"
        value={scheduleDate}
        onChange={(e) => setScheduleDate(e.target.value)}
        className="rounded-xl border px-3 py-2 text-sm theme-spa:bg-[#16221F]"
      />
      <button
        type="button"
        onClick={() => app.toggleDayClosed(scheduleDate)}
        className={`rounded-full px-4 py-2 text-sm font-medium ${
          dayClosed ? "bg-emerald-600 text-white" : "bg-red-600 text-white"
        }`}
      >
        {dayClosed ? "Открыть день" : "Закрыть весь день"}
      </button>
      <div className="flex flex-wrap gap-2">
        {TIME_SLOTS.map((slot) => {
          const disabled = app.schedule[scheduleDate]?.[slot] === false;
          return (
            <button
              key={slot}
              type="button"
              onClick={() => app.toggleSlot(scheduleDate, slot, disabled)}
              className={`rounded-full px-4 py-2 text-sm ${
                disabled
                  ? "bg-gray-300 line-through theme-spa:bg-gray-700"
                  : "bg-[#1E5646] text-white theme-spa:bg-[#C8A252] theme-spa:text-[#1a1208]"
              }`}
            >
              {slot} {disabled ? "выкл" : "вкл"}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ChatTab({
  reply,
  setReply,
  sendReply,
}: {
  reply: string;
  setReply: (s: string) => void;
  sendReply: () => void;
}) {
  const app = useApp();

  return (
    <div className="flex max-h-[50vh] flex-col gap-3">
      <div className="flex-1 space-y-2 overflow-y-auto">
        {app.messages.map((m) => (
          <ChatBubble key={m.id} m={m} />
        ))}
      </div>
      <div className="flex gap-2">
        <input
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          placeholder="Ответ гостю…"
          className="flex-1 rounded-xl border px-3 py-2 text-sm theme-spa:bg-[#16221F]"
        />
        <button
          type="button"
          onClick={sendReply}
          className="rounded-full bg-[#1E5646] px-4 py-2 text-sm text-white theme-spa:bg-[#C8A252] theme-spa:text-[#1a1208]"
        >
          Отправить
        </button>
      </div>
    </div>
  );
}

function ChatBubble({ m }: { m: { id: string; from: string; text: string } }) {
  return (
    <div
      className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${
        m.from === "guest"
          ? "mr-auto bg-[#1E5646]/10 theme-spa:bg-[#C8A252]/15"
          : "ml-auto bg-[#C8A252]/30"
      }`}
    >
      {m.text}
    </div>
  );
}

function UtmTab({
  rows,
}: {
  rows: { name: string; data: { visits: number; bookings: number } }[];
}) {
  const maxVisits = Math.max(1, ...rows.map((r) => r.data.visits));

  return (
    <div className="space-y-4">
      <p className="text-xs opacity-70">
        Источник из <code>?utm_source=</code> в URL при визите
      </p>
      {rows.map(({ name, data }) => (
        <div key={name}>
          <div className="mb-1 flex justify-between text-sm font-medium">
            <span>{name}</span>
            <span>
              визиты: {data.visits} · заявки: {data.bookings}
            </span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-black/10">
            <div
              className="h-full rounded-full bg-[#C8A252]"
              style={{ width: `${(data.visits / maxVisits) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function AuditTab({
  allBookings,
  confirmedCount,
  commission,
}: {
  allBookings: Booking[];
  confirmedCount: number;
  commission: number;
}) {
  return (
    <div className="max-h-[50vh] space-y-3 overflow-y-auto">
      <p className="rounded-2xl bg-[#C8A252]/20 p-3 text-sm">
        Подтверждённых визитов: <strong>{confirmedCount}</strong> · партнёрское
        вознаграждение (демо): <strong>{commission.toLocaleString("ru-RU")} ₩</strong>
      </p>
      {allBookings
        .slice()
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .map((b) => (
          <div
            key={b.id}
            className={`rounded-xl border p-2 text-xs ${
              b.deletedAt ? "opacity-50 line-through" : ""
            }`}
          >
            {b.createdAt.slice(0, 16)} · {b.name} · {b.status}
            {b.deletedAt ? " · удалено мастером" : ""}
          </div>
        ))}
    </div>
  );
}

function SettingsTab({
  draft,
  setDraft,
  saveSettings,
}: {
  draft: SiteSettings;
  setDraft: (s: SiteSettings) => void;
  saveSettings: () => void;
}) {
  return (
    <div className="max-h-[50vh] space-y-3 overflow-y-auto">
      {settingsFields.map(({ key, label }) => (
        <label key={key} className="block text-xs">
          <span className="font-medium">{label}</span>
          <input
            value={draft[key]}
            onChange={(e) => setDraft({ ...draft, [key]: e.target.value })}
            className="mt-1 w-full rounded-lg border px-2 py-1.5 text-sm theme-spa:bg-[#16221F]"
          />
        </label>
      ))}
      <button
        type="button"
        onClick={saveSettings}
        className="rounded-full bg-[#1E5646] px-6 py-2 text-sm text-white theme-spa:bg-[#C8A252] theme-spa:text-[#1a1208]"
      >
        Сохранить
      </button>
    </div>
  );
}