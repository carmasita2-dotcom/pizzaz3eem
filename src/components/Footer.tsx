import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Smartphone, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import axeLogo from "@/assets/axe-logo.png";

export function Footer() {
  const { t } = useI18n();
  const NAV = [
    { to: "/", label: t.nav.home },
    { to: "/services", label: t.nav.services },
    { to: "/clients", label: t.nav.clients },
    { to: "/about", label: t.nav.about },
    { to: "/team", label: t.nav.team },
    { to: "/contact", label: t.nav.contact },
  ] as const;

  return (
    <footer className="relative overflow-hidden bg-primary text-primary-foreground">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-accent-mint/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-16 lg:px-10 lg:py-24">
        <div>
          <img src={axeLogo} alt="AXE Capital" className="h-14 w-auto brightness-0 invert" />
          <p className="mt-6 max-w-md text-sm leading-relaxed text-primary-foreground/70">{t.footer.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-accent-gold px-5 py-3 text-[11px] font-bold uppercase tracking-[0.25em] text-accent-gold-foreground transition hover:brightness-110"
            >
              {t.nav.contact}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href="https://wa.me/201000135040"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.25em] text-primary-foreground transition hover:border-accent-mint hover:text-accent-mint"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div>
          <div className="mb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-accent-mint">
            {t.footer.navigate}
          </div>
          <ul className="space-y-3 text-sm">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="text-primary-foreground/75 transition hover:text-accent-mint">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-accent-mint">
            {t.footer.getInTouch}
          </div>
          <div className="space-y-4 text-sm text-primary-foreground/85">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-accent-mint" />
              <span>{t.footer.address}</span>
            </div>
            <div className="flex items-center gap-3" dir="ltr">
              <Phone className="h-4 w-4 shrink-0 text-accent-mint" />
              <a href="tel:+2033555888" className="hover:text-accent-mint">03 / 3555888</a>
            </div>
            <div className="flex items-center gap-3" dir="ltr">
              <Smartphone className="h-4 w-4 shrink-0 text-accent-mint" />
              <div className="flex flex-col">
                <a href="tel:+201000135040" className="hover:text-accent-mint">0100 013 5040</a>
                <a href="tel:+201151548240" className="hover:text-accent-mint">0115 154 8240</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-6 text-[10px] uppercase tracking-[0.25em] text-primary-foreground/40 sm:px-6 lg:px-10">
          <span suppressHydrationWarning>© {new Date().getFullYear()} AXE Capital — {t.footer.rights}</span>
          <span>{t.footer.disciplines}</span>
        </div>
      </div>
    </footer>
  );
}
