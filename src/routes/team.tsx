import { createFileRoute } from "@tanstack/react-router";
import { UserCircle2 } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SiteLayout, PageHero } from "@/components/SiteLayout";
import teamImg from "@/assets/team.jpg";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Team — AXE Capital" },
      { name: "description", content: "Senior interdisciplinary advisors in finance, law, tax and management — one integrated team." },
      { property: "og:title", content: "Our Team — AXE Capital" },
      { property: "og:description", content: "Senior interdisciplinary advisors, one integrated practice." },
    ],
  }),
  component: TeamPage,
});

function TeamPage() {
  const { t, lang } = useI18n();

  return (
    <SiteLayout>
      <PageHero
        eyebrow={t.team.eyebrow}
        image={teamImg}
        title={
          <>
            {lang === "ar" ? "استشاريون " : "Senior "}
            <span className="bg-gradient-to-r from-accent-mint to-accent-gold bg-clip-text text-transparent">
              {lang === "ar" ? "كبار." : "advisors."}
            </span>
          </>
        }
        subtitle={t.team.subtitle}
      />

      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {t.team.members.map((m, i) => (
              <div key={m.name} className="bento-card bento-card-hover group overflow-hidden p-8 md:p-10">
                <div className="flex items-start gap-5">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-glow text-primary-foreground">
                    <UserCircle2 className="h-8 w-8" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent-gold">
                      {String(i + 1).padStart(2, "0")} · {m.role}
                    </div>
                    <h3 className="mt-2 text-2xl text-primary">{m.name}</h3>
                  </div>
                </div>
                <p className="mt-6 leading-relaxed text-muted-foreground">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
