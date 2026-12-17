import { MapPin, Phone, Smartphone, Mail } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export function ContactDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const { t, lang } = useI18n();
  const isAr = lang === "ar";
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg overflow-hidden border-0 bg-primary p-0 text-primary-foreground shadow-2xl">
        <div className="relative">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent-gold via-accent-mint to-accent-gold" />
          <div
            className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full opacity-[0.08]"
            style={{ background: "radial-gradient(circle, var(--accent-mint) 0%, transparent 70%)" }}
          />

          <div className="px-8 pb-8 pt-10 sm:px-10 sm:pb-10 sm:pt-12">
            <DialogHeader className="space-y-3 text-start">
              <div className="flex items-center gap-3">
                <div className="h-px w-10 bg-accent-gold" />
                <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-accent-mint">
                  {t.footer.getInTouch}
                </span>
              </div>
              <DialogTitle className="text-3xl font-light leading-tight text-primary-foreground sm:text-4xl">
                {isAr ? "تواصل مع " : "Contact "}
                <span className="text-accent-mint">{isAr ? "أكس كابيتال" : "AXE Capital"}</span>
              </DialogTitle>
              <DialogDescription className="text-sm leading-relaxed text-primary-foreground/70">
                {isAr
                  ? "فريقنا جاهز لخدمتك — تواصل معنا عبر أي من القنوات التالية."
                  : "Our team is ready to serve you — reach us through any of the channels below."}
              </DialogDescription>
            </DialogHeader>

            <div className="mt-8 space-y-5">
              <Row icon={<MapPin className="h-4 w-4" />} label={isAr ? "العنوان" : "Address"}>
                <p className="mt-1.5 text-sm leading-relaxed text-primary-foreground/90">{t.footer.address}</p>
              </Row>
              <Row icon={<Phone className="h-4 w-4" />} label={isAr ? "أرضي" : "Landline"}>
                <a href="tel:+2033555888" dir="ltr" className="mt-1.5 block text-base font-medium tracking-wide text-primary-foreground transition-colors hover:text-accent-mint">
                  03 / 3555888
                </a>
              </Row>
              <Row icon={<Smartphone className="h-4 w-4" />} label={isAr ? "موبايل" : "Mobile"}>
                <div className="mt-1.5 flex flex-col gap-1" dir="ltr">
                  <a href="tel:+201000135040" className="text-base font-medium tracking-wide text-primary-foreground transition-colors hover:text-accent-mint">0100 013 5040</a>
                  <a href="tel:+201151548240" className="text-base font-medium tracking-wide text-primary-foreground transition-colors hover:text-accent-mint">0115 154 8240</a>
                </div>
              </Row>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-primary-foreground/10 pt-6 sm:flex-row">
              <a href="tel:+2033555888" className="inline-flex flex-1 items-center justify-center gap-2 bg-accent-gold px-5 py-3 text-[11px] font-bold uppercase tracking-[0.25em] text-accent-gold-foreground transition hover:brightness-110">
                <Phone className="h-4 w-4" />
                {isAr ? "اتصل الآن" : "Call Now"}
              </a>
              <a href="https://wa.me/201000135040" target="_blank" rel="noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 border border-primary-foreground/25 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.25em] text-primary-foreground transition hover:border-accent-mint hover:text-accent-mint">
                <Mail className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Row({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4 border-t border-primary-foreground/10 pt-5">
      <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent-mint/40 text-accent-mint">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-[9px] font-bold uppercase tracking-[0.3em] text-accent-mint/80">{label}</div>
        {children}
      </div>
    </div>
  );
}
