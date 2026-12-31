import { useCallback, useState } from "react";
import { AdminPanel } from "./components/AdminPanel";
import { BackMap } from "./components/BackMap";
import { BookingCalendar } from "./components/BookingCalendar";
import { CertificatesColumn } from "./components/CertificatesColumn";
import { ClientMemo } from "./components/ClientMemo";
import { ContactSection } from "./components/ContactSection";
import { Header } from "./components/Header";
import { LeadOffer } from "./components/LeadOffer";
import { MasterPortrait } from "./components/MasterPortrait";
import { MiniChat } from "./components/MiniChat";
import { PinModal } from "./components/PinModal";
import { SiteFooter } from "./components/SiteFooter";
import { TopActions } from "./components/TopActions";
import { Card } from "./components/ui/Card";

export default function App() {
  const [pinOpen, setPinOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const scrollToBooking = useCallback(() => {
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const onPinSuccess = () => {
    setPinOpen(false);
    setAdminOpen(true);
  };

  return (
    <div className="min-h-dvh bg-[#F7F5F0] px-4 pb-10 pt-4 theme-spa:bg-[#16221F]">
      <div className="mx-auto max-w-6xl">
        <Header />
        <div className="grid gap-8 lg:grid-cols-[minmax(260px,320px)_1fr]">
          <aside className="space-y-6">
            <Card className="p-5">
              <MasterPortrait onSecretUnlock={() => setPinOpen(true)} />
            </Card>
            <CertificatesColumn />
          </aside>
          <main className="space-y-6">
            <TopActions />
            <LeadOffer onBook={scrollToBooking} />
            <BackMap onBook={scrollToBooking} />
            <BookingCalendar id="booking" />
            <ClientMemo />
            <ContactSection onOpenChat={() => setChatOpen(true)} />
            <SiteFooter />
          </main>
        </div>
      </div>

      <PinModal
        open={pinOpen}
        onClose={() => setPinOpen(false)}
        onSuccess={onPinSuccess}
      />
      <AdminPanel open={adminOpen} onClose={() => setAdminOpen(false)} />
      <MiniChat
        open={chatOpen}
        onClose={() => setChatOpen(false)}
        onOpen={() => setChatOpen(true)}
      />
    </div>
  );
}