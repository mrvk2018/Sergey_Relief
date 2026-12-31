import { CalendarCheck } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import { useApp } from "../context/AppContext";
import { SERVICES, TIME_SLOTS, type ServiceId, type TimeSlot } from "../types";
import { Card } from "./ui/Card";

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function addDays(iso: string, n: number) {
  const d = new Date(iso + "T12:00:00");
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}

export function BookingCalendar({
  prefillService,
  id,
}: {
  prefillService?: ServiceId;
  id?: string;
}) {
  const { addBooking, isSlotAvailable, isDayClosed, telegramUser } = useApp();
  const [date, setDate] = useState(todayStr());
  const [time, setTime] = useState<TimeSlot | "">("");
  const [service, setService] = useState<ServiceId>(
    prefillService ?? "free-back-check",
  );
  const [name, setName] = useState(telegramUser?.name ?? "");
  const [contact, setContact] = useState("");
  const [done, setDone] = useState(false);

  const dates = useMemo(() => {
    const start = todayStr();
    return Array.from({ length: 14 }, (_, i) => addDays(start, i));
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!time || !name.trim() || !contact.trim()) return;
    if (!isSlotAvailable(date, time)) return;
    addBooking({ date, time, service, name: name.trim(), contact: contact.trim() });
    setDone(true);
    setTime("");
    setTimeout(() => setDone(false), 4000);
  };

  return (
    <Card className="p-6" id={id ?? "booking"}>
      <CalendarHeader />
      <form onSubmit={submit} className="mt-4 space-y-4">
        <div>
          <label className="text-xs font-semibold text-[#1E5646] theme-spa:text-[#C8A252]">
            Дата
          </label>
          <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
            {dates.map((d) => {
              const closed = isDayClosed(d);
              return (
                <button
                  key={d}
                  type="button"
                  disabled={closed}
                  onClick={() => setDate(d)}
                  className={`shrink-0 rounded-xl px-3 py-2 text-xs font-medium ${
                    date === d
                      ? "bg-[#1E5646] text-white"
                      : closed
                        ? "bg-gray-200 text-gray-400 line-through theme-spa:bg-gray-800"
                        : "bg-[#1E5646]/10 text-[#1E5646] theme-spa:bg-[#C8A252]/15 theme-spa:text-[#E8EBE9]"
                  }`}
                >
                  {new Date(d + "T12:00:00").toLocaleDateString("ru-RU", {
                    day: "numeric",
                    month: "short",
                  })}
                </button>
              );
            })}
          </div>
        </div>

        <TimeSlotPicker date={date} time={time} setTime={setTime} />

        <div>
          <label className="text-xs font-semibold text-[#1E5646] theme-spa:text-[#C8A252]">
            Услуга
          </label>
          <select
            value={service}
            onChange={(e) => setService(e.target.value as ServiceId)}
            className="mt-1 w-full rounded-xl border border-[#1E5646]/20 bg-white/80 px-3 py-2 text-sm theme-spa:border-[#C8A252]/30 theme-spa:bg-[#16221F]"
          >
            {(Object.keys(SERVICES) as ServiceId[]).map((id) => (
              <option key={id} value={id}>
                {SERVICES[id].label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <NameField name={name} setName={setName} />
          <div>
            <label className="text-xs font-semibold text-[#1E5646] theme-spa:text-[#C8A252]">
              Телефон или Telegram
            </label>
            <input
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#1E5646]/20 bg-white/80 px-3 py-2 text-sm theme-spa:border-[#C8A252]/30 theme-spa:bg-[#16221F]"
              placeholder="+82 … / @username"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-[#C8A252] py-3 text-sm font-bold text-[#1a1208] shadow-lg hover:bg-[#E8D4A8]"
        >
          Забронировать слот
        </button>
        {done && (
          <p className="text-center text-sm font-medium text-[#1E5646] theme-spa:text-[#C8A252]">
            Заявка отправлена! Сергей свяжется для подтверждения.
          </p>
        )}
      </form>
    </Card>
  );
}

function CalendarHeader() {
  return (
    <>
      <div className="flex items-center gap-2">
        <CalendarCheck className="text-[#1E5646] theme-spa:text-[#C8A252]" />
        <h2 className="text-lg font-bold text-[#1E5646] theme-spa:text-[#E8EBE9]">
          Онлайн-запись
        </h2>
      </div>
      <p className="mt-1 text-sm text-[#1E5646]/70 theme-spa:text-[#E8EBE9]/65">
        Выберите удобное время — занятый слот сразу отмечается
      </p>
    </>
  );
}

function TimeSlotPicker({
  date,
  time,
  setTime,
}: {
  date: string;
  time: TimeSlot | "";
  setTime: (t: TimeSlot) => void;
}) {
  const { isSlotAvailable, isDayClosed } = useApp();

  return (
    <div>
      <label className="text-xs font-semibold text-[#1E5646] theme-spa:text-[#C8A252]">
        Время
      </label>
      <div className="mt-2 flex flex-wrap gap-2">
        {TIME_SLOTS.map((slot) => {
          const free = isSlotAvailable(date, slot) && !isDayClosed(date);
          return (
            <button
              key={slot}
              type="button"
              disabled={!free}
              onClick={() => setTime(slot)}
              className={`rounded-full px-4 py-2 text-sm font-medium ${
                !free
                  ? "cursor-not-allowed bg-gray-200 text-gray-500 line-through theme-spa:bg-gray-800"
                  : time === slot
                    ? "bg-[#1E5646] text-white"
                    : "bg-[#1E5646]/10 text-[#1E5646] theme-spa:bg-[#C8A252]/20 theme-spa:text-[#E8EBE9]"
              }`}
            >
              {slot}
              {!free ? " · Занято" : ""}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function NameField({
  name,
  setName,
}: {
  name: string;
  setName: (v: string) => void;
}) {
  return (
    <div>
      <label className="text-xs font-semibold text-[#1E5646] theme-spa:text-[#C8A252]">
        Ваше имя
      </label>
      <input
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="mt-1 w-full rounded-xl border border-[#1E5646]/20 bg-white/80 px-3 py-2 text-sm theme-spa:border-[#C8A252]/30 theme-spa:bg-[#16221F]"
      />
    </div>
  );
}