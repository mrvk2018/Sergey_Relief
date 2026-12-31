import { Delete } from "lucide-react";
import { useState } from "react";
import { useApp } from "../context/AppContext";
import { Modal } from "./ui/Modal";

const MASTER_PIN = "0000";
const SUPER_PIN = "2604";

export function PinModal({
  open,
  onClose,
  onSuccess,
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const { setAdminRole } = useApp();
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);

  const press = (d: string) => {
    if (pin.length >= 4) return;
    const next = pin + d;
    setPin(next);
    setError(false);
    if (next.length === 4) {
      if (next === SUPER_PIN) {
        setAdminRole("super");
        setPin("");
        onSuccess();
      } else if (next === MASTER_PIN) {
        setAdminRole("master");
        setPin("");
        onSuccess();
      } else {
        setError(true);
        setTimeout(() => {
          setPin("");
          setError(false);
        }, 600);
      }
    }
  };

  const back = () => {
    setPin((p) => p.slice(0, -1));
    setError(false);
  };

  const handleClose = () => {
    setPin("");
    setError(false);
    onClose();
  };

  return (
    <Modal open={open} onClose={handleClose} title="Кабинет мастера">
      <p className="mb-4 text-center text-sm text-[#1E5646]/70 theme-spa:text-[#E8EBE9]/70">
        Введите 4-значный код
      </p>
      <div className="mb-6 flex justify-center gap-3">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={`flex h-12 w-12 items-center justify-center rounded-xl border-2 text-xl ${
              error
                ? "border-red-400 bg-red-50"
                : "border-[#1E5646]/30 bg-white theme-spa:border-[#C8A252]/40 theme-spa:bg-[#16221F]"
            }`}
          >
            {pin[i] ? "•" : ""}
          </span>
        ))}
      </div>
      <div className="mx-auto grid max-w-[220px] grid-cols-3 gap-2">
        {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"].map((key) => (
          <button
            key={key || "empty"}
            type="button"
            disabled={key === ""}
            onClick={() => (key === "⌫" ? back() : press(key))}
            className={`flex h-14 items-center justify-center rounded-2xl text-lg font-semibold ${
              key === ""
                ? "invisible"
                : "bg-[#1E5646]/10 text-[#1E5646] hover:bg-[#1E5646]/20 theme-spa:bg-[#C8A252]/15 theme-spa:text-[#C8A252]"
            }`}
          >
            {key === "⌫" ? <Delete size={22} /> : key}
          </button>
        ))}
      </div>
    </Modal>
  );
}