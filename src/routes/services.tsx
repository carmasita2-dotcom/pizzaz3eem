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
  ArrowUpRight,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SiteLayout, PageHero } from "@/components/SiteLayout";
import { ServiceDialog } from "@/components/ServiceDialog";
import financeImg from "@/assets/finance.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — AXE Capital" },
      { name: "description", content: "Eight specialized practice areas across financial, legal, management and collection consultancy." },
      { property: "og:title", content: "Our Services — AXE Capital" },
      { property: "og:description", content: "Financial, legal, management and collection consultancy for enterprise clients." },
    ],
  }),
  component: ServicesPage,
});

const ICONS = [TrendingUp, Briefcase, Scale, Landmark, Building2, FileSearch, Wallet, ClipboardCheck];

function ServicesPage() {
  const { t, lang } = useI18n();
  const [openIdx, setOpenIdx] = useState<number>(-1);

  return (
    <SiteLayout>
      <PageHero
        eyebrow={t.services.eyebrow}
        image={financeImg}
        title={
          <>
            {lang === "ar" ? "خدماتنا " : "What "}
            <span className="bg-gradient-to-r from-accent-mint to-accent-gold bg-clip-text text-transparent">
              {lang === "ar" ? "المتخصصة." : "we deliver."}
            </span>
          </>
        }
        subtitle={t.services.subtitle}
      />

      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.services.items.map((item, idx) => {
              const Icon = ICONS[idx];
              const featured = idx === 0;
              return (
                <button
                  type="button"
                  key={item.title}
                  onClick={() => setOpenIdx(idx)}
                  className={`bento-card bento-card-hover group relative block cursor-pointer p-8 text-start ${featured ? "lg:col-span-2 lg:row-span-1" : ""} ${
                    featured ? "bg-primary text-primary-foreground" : ""
                  }`}
                >
                  <div className={`mb-8 flex items-center justify-between`}>
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                        featured ? "bg-accent-mint/15 text-accent-mint" : "bg-primary/5 text-accent-gold group-hover:bg-accent-gold group-hover:text-accent-gold-foreground"
                      } transition`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className={`text-xs font-bold ${featured ? "text-accent-mint/70" : "text-accent-gold/70"}`}>
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className={`text-2xl leading-tight ${featured ? "text-primary-foreground" : "text-primary"} ${featured ? "lg:text-3xl" : ""}`}>
                    {item.title}
                  </h3>
                  <p className={`mt-4 leading-relaxed ${featured ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                    {item.desc}
                  </p>
                  <ArrowUpRight
                    className={`mt-8 h-5 w-5 transition-all ${
                      featured ? "text-accent-mint" : "text-primary/30 group-hover:text-accent-gold"
                    } rtl:-scale-x-100`}
                  />
                </button>
              );
            })}
          </div>

          <div className="mt-16 rounded-3xl bg-gradient-to-br from-primary to-primary-glow p-8 text-primary-foreground md:p-14">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.4fr_auto]">
              <div>
                <h3 className="text-3xl leading-tight text-primary-foreground text-balance md:text-4xl">
                  {lang === "ar" ? "لا تجد ما تبحث عنه؟" : "Need something more tailored?"}
                </h3>
                <p className="mt-3 text-primary-foreground/70">
                  {lang === "ar"
                    ? "نصمم تكليفات مخصصة تجمع بين خدماتنا وفقاً لاحتياج مؤسستك."
                    : "We design custom mandates that combine our practice areas to fit your organization."}
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-accent-gold px-7 py-4 text-[11px] font-bold uppercase tracking-[0.25em] text-accent-gold-foreground transition hover:brightness-110"
              >
                {t.nav.contact}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ServiceDialog
        open={openIdx >= 0}
        onOpenChange={(o) => !o && setOpenIdx(-1)}
        index={openIdx}
        Icon={openIdx >= 0 ? ICONS[openIdx] : ICONS[0]}
      />
    </SiteLayout>
  );
}
