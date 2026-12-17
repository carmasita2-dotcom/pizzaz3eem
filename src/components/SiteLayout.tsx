import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { useI18n } from "@/lib/i18n";

export function SiteLayout({ children }: { children: ReactNode }) {
  const { transitioning, lang } = useI18n();
  return (
    <div
      className="min-h-screen overflow-x-hidden bg-background text-foreground"
      style={{
        opacity: transitioning ? 0 : 1,
        filter: transitioning ? "blur(6px)" : "blur(0)",
        transition: "opacity 320ms ease, filter 320ms ease",
      }}
    >
      <Header />
      <main className="pt-20 sm:pt-24">{children}</main>
      <Footer />
      <span className="sr-only">{lang}</span>
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      {image && (
        <div className="absolute inset-0">
          <img src={image} alt="" className="h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/80 to-primary" />
        </div>
      )}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-accent-mint/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-accent-gold/20 blur-3xl" />

      <div className="relative mx-auto max-w-[1440px] px-4 py-20 sm:px-6 md:py-28 lg:px-10 lg:py-32">
        <div className="mb-5 inline-flex items-center gap-3">
          <span className="h-px w-8 bg-accent-mint" />
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent-mint">{eyebrow}</span>
        </div>
        <h1 className="max-w-4xl text-4xl leading-[1.05] text-primary-foreground text-balance sm:text-5xl md:text-6xl lg:text-7xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-primary-foreground/70 md:mt-8 md:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
