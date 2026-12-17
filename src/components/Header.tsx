import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Globe, Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import axeLogo from "@/assets/axe-logo.png";
import { ContactDialog } from "./ContactDialog";
import { ThemeToggle } from "./ThemeToggle";

function LangToggle({ compact = false }: { compact?: boolean }) {
  const { lang, toggle } = useI18n();
  return (
    <button
      onClick={toggle}
      aria-label="Toggle language"
      className={`inline-flex items-center gap-2 rounded-full border border-primary/15 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.25em] text-primary transition hover:border-accent-gold hover:text-accent-gold ${compact ? "" : ""}`}
    >
      <Globe className="h-3.5 w-3.5" />
      {lang === "en" ? "AR" : "EN"}
    </button>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const { t, lang } = useI18n();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const NAV = [
    { to: "/", label: t.nav.home },
    { to: "/services", label: t.nav.services },
    { to: "/clients", label: t.nav.clients },
    { to: "/about", label: t.nav.about },
    { to: "/team", label: t.nav.team },
    { to: "/contact", label: t.nav.contact },
  ] as const;

  const linkCls = (to: string) => {
    const active = pathname === to;
    return `relative transition-colors ${active ? "text-primary" : "text-primary/60 hover:text-accent-gold"} ${lang === "ar" ? "text-sm font-semibold" : "text-[11px] font-bold uppercase tracking-[0.22em]"}`;
  };

  return (
    <>
      <ContactDialog open={contactOpen} onOpenChange={setContactOpen} />
      <header className="fixed top-0 z-50 w-full border-b border-primary/10 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4 lg:px-10">
          <Link to="/" className="flex items-center">
            <img src={axeLogo} alt="AXE Capital" className="h-10 w-auto object-contain sm:h-12" />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} className={linkCls(n.to)}>
                {n.label}
                {pathname === n.to && (
                  <span className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-accent-gold to-accent-mint" />
                )}
              </Link>
            ))}
            <span className="h-5 w-px bg-primary/15" />
            <button
              onClick={() => setContactOpen(true)}
              className={`inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-primary-foreground transition hover:bg-accent-gold hover:text-accent-gold-foreground ${lang === "ar" ? "text-sm font-semibold" : "text-[11px] font-bold uppercase tracking-[0.22em]"}`}
            >
              <Phone className="h-3.5 w-3.5" />
              {t.nav.contact}
            </button>
            <LangToggle />
            <ThemeToggle />
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setContactOpen(true)}
              aria-label="Contact us"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground transition hover:bg-accent-gold hover:text-accent-gold-foreground"
            >
              <Phone className="h-4 w-4" />
            </button>
            <LangToggle compact />
            <ThemeToggle />
            <button aria-label="Toggle menu" onClick={() => setOpen(!open)} className="p-2 text-primary">
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-primary/10 bg-background lg:hidden">
            <nav className="flex flex-col px-6 py-4">
              {NAV.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="border-b border-primary/5 py-4 text-xs font-bold uppercase tracking-[0.25em] text-primary/80"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
