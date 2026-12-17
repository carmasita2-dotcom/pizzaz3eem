import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Award, Target, Handshake, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SiteLayout, PageHero } from "@/components/SiteLayout";
import buildingImg from "@/assets/building.jpg";
import teamImg from "@/assets/team.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — AXE Capital" },
      { name: "description", content: "A consultancy defined by discipline, expertise and long-term partnership with Egypt's leading corporate groups." },
      { property: "og:title", content: "About — AXE Capital" },
      { property: "og:description", content: "Discipline, expertise and partnership at enterprise scale." },
    ],
  }),
  component: AboutPage,
});

const VALUE_ICONS = [ShieldCheck, Award, Target, Handshake];

function AboutPage() {
  const { t, lang } = useI18n();

  return (
    <SiteLayout>
      <PageHero
        eyebrow={t.about.eyebrow}
        image={buildingImg}
        title={
          <>
            {lang === "ar" ? "شركة استشارات " : "A consultancy "}
            <span className="bg-gradient-to-r from-accent-mint to-accent-gold bg-clip-text text-transparent">
              {lang === "ar" ? "بالانضباط." : "of discipline."}
            </span>
          </>
        }
        subtitle={t.about.p1}
      />

      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-6 md:gap-5">
            {/* Text card */}
            <div className="bento-card p-8 md:col-span-4 md:p-12">
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent-gold">
                {lang === "ar" ? "قصتنا" : "Our story"}
              </span>
              <h2 className="mt-3 text-3xl leading-tight text-primary text-balance md:text-4xl">
                {t.about.heading}
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{t.about.p2}</p>
            </div>

            {/* Image card */}
            <div className="bento-card relative min-h-[280px] md:col-span-2">
              <img src={teamImg} alt="Our team" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent" />
              <div className="relative flex h-full flex-col justify-end p-6 text-primary-foreground">
                <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent-mint">
                  {lang === "ar" ? "فريق واحد" : "One team"}
                </div>
                <div className="mt-1 text-xl">{lang === "ar" ? "خبرات متكاملة" : "Integrated expertise"}</div>
              </div>
            </div>

            {/* Values bento */}
            {t.about.values.map((v, i) => {
              const Icon = VALUE_ICONS[i];
              const dark = i === 1;
              return (
                <div
                  key={v.title}
                  className={`bento-card bento-card-hover md:col-span-3 lg:col-span-3 p-8 ${dark ? "bg-primary text-primary-foreground" : ""}`}
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                      dark ? "bg-accent-mint/15 text-accent-mint" : "bg-primary/5 text-accent-gold"
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className={`mt-5 text-2xl ${dark ? "text-primary-foreground" : "text-primary"}`}>{v.title}</h3>
                  <p className={`mt-3 leading-relaxed ${dark ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-border bg-secondary/40 p-8 md:p-10">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent-gold">{lang === "ar" ? "لقاء الفريق" : "Meet the team"}</div>
              <div className="mt-2 text-2xl text-primary md:text-3xl">{t.team.heading}</div>
            </div>
            <Link
              to="/team"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-[11px] font-bold uppercase tracking-[0.25em] text-primary-foreground transition hover:bg-accent-gold hover:text-accent-gold-foreground"
            >
              {t.nav.team}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
