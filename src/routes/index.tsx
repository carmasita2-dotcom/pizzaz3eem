import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Scale,
  TrendingUp,
  Briefcase,
  Building2,
  FileSearch,
  Wallet,
  Landmark,
  ClipboardCheck,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SiteLayout } from "@/components/SiteLayout";
import { ServiceDialog } from "@/components/ServiceDialog";
import heroImg from "@/assets/hero-ocean.jpg";
import financeImg from "@/assets/finance.jpg";
import teamImg from "@/assets/team.jpg";
import buildingImg from "@/assets/building.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AXE Capital — Financial, Legal & Management Consultancy in Egypt" },
      {
        name: "description",
        content:
          "AXE Capital delivers financial, legal, management consultancy and commercial collection services for Egypt's largest corporate groups.",
      },
      { property: "og:title", content: "AXE Capital — Financial, Legal & Management Consultancy" },
      { property: "og:description", content: "Enterprise advisory for Egypt's leading corporate groups." },
    ],
  }),
  component: Index,
});

const SERVICE_ICONS = [TrendingUp, Briefcase, Scale, Landmark, Building2, FileSearch, Wallet, ClipboardCheck];

function Index() {
  const { t, lang } = useI18n();
  const [openService, setOpenService] = useState<number>(-1);


  return (
    <SiteLayout>
      {/* HERO — bento hero with image + stats */}
      <section className="relative -mt-20 overflow-hidden bg-primary pt-20 text-primary-foreground sm:-mt-24 sm:pt-24">
        <div className="absolute inset-0">
          <img src={heroImg} alt="" className="h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary/85 to-primary" />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        <div className="pointer-events-none absolute -right-40 top-40 h-[500px] w-[500px] rounded-full bg-accent-mint/15 blur-3xl" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[500px] w-[500px] rounded-full bg-accent-gold/15 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1440px] grid-cols-12 gap-6 px-4 py-16 sm:px-6 md:py-24 lg:px-10 lg:py-32">
          <div className="col-span-12 lg:col-span-8">
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-primary-foreground/15 bg-primary-foreground/[0.03] px-4 py-2 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-mint opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-mint" />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent-mint">
                {t.hero.badge}
              </span>
            </div>

            <h1 className="text-[2.5rem] leading-[1.02] text-primary-foreground text-balance sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem]">
              {t.hero.title1}{" "}
              <span className="bg-gradient-to-r from-accent-mint to-accent-gold bg-clip-text text-transparent">
                {t.hero.title2}
              </span>{" "}
              {t.hero.title3}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-primary-foreground/70 md:mt-8 md:text-lg">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/services"
                className="group inline-flex items-center gap-3 rounded-full bg-accent-gold px-6 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-accent-gold-foreground transition hover:brightness-110 sm:px-8 sm:py-4"
              >
                {t.hero.ctaServices}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-3 rounded-full border border-primary-foreground/25 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground transition hover:border-accent-mint hover:text-accent-mint sm:px-8 sm:py-4"
              >
                {t.hero.ctaWho}
              </Link>
            </div>
          </div>

          {/* Floating stats card */}
          <div className="col-span-12 lg:col-span-4">
            <div className="relative rounded-3xl border border-primary-foreground/10 bg-primary-foreground/[0.04] p-8 backdrop-blur-xl">
              <div className="absolute -top-3 left-8 rounded-full bg-accent-gold px-4 py-1 text-[9px] font-bold uppercase tracking-[0.3em] text-accent-gold-foreground">
                {lang === "ar" ? "بأرقام" : "By the numbers"}
              </div>
              <div className="grid grid-cols-3 gap-4 sm:grid-cols-1 sm:gap-6">
                {[
                  ["13+", t.hero.stat1Label],
                  ["08", t.hero.stat2Label],
                  ["A+", t.hero.stat3Label],
                ].map(([n, l]) => (
                  <div key={l} className="border-b border-primary-foreground/10 pb-4 last:border-b-0 last:pb-0">
                    <div className="bg-gradient-to-br from-accent-mint to-accent-gold bg-clip-text text-4xl font-bold text-transparent sm:text-5xl">
                      {n}
                    </div>
                    <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.25em] text-primary-foreground/60">
                      {l}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENTO — Who / What / Where */}
      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent-gold">
                {t.who.eyebrow}
              </span>
              <h2 className="mt-3 max-w-2xl text-3xl leading-tight text-primary text-balance sm:text-4xl md:text-5xl">
                {t.who.heading}
              </h2>
            </div>
            <Link
              to="/about"
              className="group inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.25em] text-primary transition hover:text-accent-gold"
            >
              {t.common.learnMore}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:gap-5">
            {/* Big text card */}
            <div className="bento-card bento-card-hover md:col-span-4 md:row-span-2 p-8 md:p-12">
              <div className="flex h-full flex-col justify-between gap-8">
                <p className="text-2xl leading-snug text-primary md:text-3xl">
                  {t.who.p1a}
                  <span className="bg-gradient-to-r from-accent-gold to-accent-mint bg-clip-text text-transparent">AXE Capital</span>
                  {t.who.p1b}
                </p>
                <div>
                  <p className="text-muted-foreground">{t.who.p2}</p>
                  <ul className="mt-6 space-y-3">
                    {t.who.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3 text-sm text-foreground/80">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-gold" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Image card */}
            <div className="bento-card bento-card-hover relative md:col-span-2 min-h-[280px]">
              <img src={buildingImg} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />
              <div className="relative flex h-full flex-col justify-end p-6">
                <Sparkles className="mb-3 h-6 w-6 text-accent-mint" />
                <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent-mint">
                  {lang === "ar" ? "منذ سنوات" : "Since inception"}
                </div>
                <div className="mt-1 text-2xl text-primary-foreground">
                  {lang === "ar" ? "خبرة مؤسسية" : "Enterprise expertise"}
                </div>
              </div>
            </div>

            {/* Gradient CTA card */}
            <div className="bento-card md:col-span-2 relative overflow-hidden p-6 text-primary-foreground" style={{ background: "var(--gradient-hero)" }}>
              <ShieldCheck className="mb-4 h-8 w-8 text-accent-mint" />
              <div className="text-lg">
                {lang === "ar" ? "استشارات بمعايير المؤسسات الكبرى" : "Enterprise-grade advisory."}
              </div>
              <Link
                to="/services"
                className="mt-6 inline-flex items-center gap-2 border-b border-accent-mint pb-1 text-[10px] font-bold uppercase tracking-[0.25em] text-accent-mint"
              >
                {t.nav.services}
                <ArrowRight className="h-3 w-3 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES bento preview */}
      <section className="bg-secondary/40 py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent-gold">
                {t.services.eyebrow}
              </span>
              <h2 className="mt-3 max-w-2xl text-3xl leading-tight text-primary text-balance sm:text-4xl md:text-5xl">
                {t.services.heading}
              </h2>
            </div>
            <p className="max-w-sm text-sm text-muted-foreground">{t.services.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.services.items.slice(0, 4).map((item, idx) => {
              const Icon = SERVICE_ICONS[idx];
              return (
                <button
                  type="button"
                  onClick={() => setOpenService(idx)}
                  key={item.title}
                  className="bento-card bento-card-hover group flex cursor-pointer flex-col gap-6 p-6 text-start"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/5 text-accent-gold transition group-hover:bg-accent-gold group-hover:text-accent-gold-foreground">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-bold text-accent-gold/70">{String(idx + 1).padStart(2, "0")}</span>
                  </div>
                  <div>
                    <h3 className="text-xl leading-tight text-primary">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                  </div>
                  <ArrowUpRight className="mt-auto h-5 w-5 text-primary/30 transition group-hover:text-accent-gold rtl:-scale-x-100" />
                </button>
              );
            })}
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-primary/15 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.25em] text-primary transition hover:bg-primary hover:text-primary-foreground"
            >
              {lang === "ar" ? "جميع الخدمات" : "View all services"}
              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="relative overflow-hidden bg-primary py-20 text-primary-foreground md:py-28">
        <div className="absolute inset-0">
          <img src={teamImg} alt="" loading="lazy" className="h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/60" />
        </div>
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-accent-mint/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent-mint">
              {lang === "ar" ? "ابدأ الآن" : "Let's talk"}
            </span>
            <h2 className="mt-4 text-4xl leading-tight text-primary-foreground text-balance sm:text-5xl md:text-6xl">
              {lang === "ar" ? (
                <>
                  جاهز <span className="bg-gradient-to-r from-accent-mint to-accent-gold bg-clip-text text-transparent">للنمو؟</span>
                </>
              ) : (
                <>
                  Ready to{" "}
                  <span className="bg-gradient-to-r from-accent-mint to-accent-gold bg-clip-text text-transparent">
                    scale?
                  </span>
                </>
              )}
            </h2>
            <p className="mt-6 max-w-md text-primary-foreground/70">{t.footer.tagline}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-accent-gold px-7 py-4 text-xs font-bold uppercase tracking-[0.25em] text-accent-gold-foreground transition hover:brightness-110"
            >
              {t.nav.contact}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to="/clients"
              className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 px-7 py-4 text-xs font-bold uppercase tracking-[0.25em] text-primary-foreground transition hover:border-accent-mint hover:text-accent-mint"
            >
              {t.nav.clients}
            </Link>
          </div>
        </div>
      </section>

      {/* Finance image strip */}
      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative overflow-hidden rounded-3xl">
              <img src={financeImg} alt="Financial advisory" loading="lazy" className="h-full w-full object-cover" />
              <div className="absolute bottom-6 left-6 rounded-full bg-primary/90 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.3em] text-accent-mint backdrop-blur">
                {lang === "ar" ? "استشارات مالية" : "Financial advisory"}
              </div>
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent-gold">
                {t.about.eyebrow}
              </span>
              <h2 className="mt-3 text-3xl leading-tight text-primary text-balance sm:text-4xl md:text-5xl">
                {t.about.heading}
              </h2>
              <p className="mt-6 leading-relaxed text-muted-foreground">{t.about.p1}</p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {t.about.pills.map(([a, b]) => (
                  <div key={a} className="rounded-2xl border border-border bg-card p-5">
                    <div className="text-lg text-primary">{a}</div>
                    <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.3em] text-accent-gold">{b}</div>
                  </div>
                ))}
              </div>
              <Link
                to="/about"
                className="mt-8 inline-flex items-center gap-2 border-b-2 border-accent-gold pb-1 text-[10px] font-bold uppercase tracking-[0.3em] text-primary transition hover:text-accent-gold"
              >
                {t.common.readMore} <ArrowRight className="h-3 w-3 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ServiceDialog
        open={openService >= 0}
        onOpenChange={(o) => !o && setOpenService(-1)}
        index={openService}
        Icon={openService >= 0 ? SERVICE_ICONS[openService] : SERVICE_ICONS[0]}
      />
    </SiteLayout>
  );
}
