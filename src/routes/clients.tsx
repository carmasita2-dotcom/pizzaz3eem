import { createFileRoute } from "@tanstack/react-router";
import { Building2 } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SiteLayout, PageHero } from "@/components/SiteLayout";
import cityImg from "@/assets/city.jpg";

export const Route = createFileRoute("/clients")({
  head: () => ({
    meta: [
      { title: "Clients — AXE Capital" },
      { name: "description", content: "A portfolio of leading Egyptian corporate groups across manufacturing, retail, food, logistics and finance." },
      { property: "og:title", content: "Our Clients — AXE Capital" },
      { property: "og:description", content: "Trusted by Egypt's leading corporate groups." },
    ],
  }),
  component: ClientsPage,
});

function ClientsPage() {
  const { t, lang } = useI18n();

  return (
    <SiteLayout>
      <PageHero
        eyebrow={t.clients.eyebrow}
        image={cityImg}
        title={
          <>
            {lang === "ar" ? "ثقة " : "Trusted by "}
            <span className="bg-gradient-to-r from-accent-mint to-accent-gold bg-clip-text text-transparent">
              {lang === "ar" ? "كبرى المجموعات." : "leading groups."}
            </span>
          </>
        }
        subtitle={t.clients.subtitle}
      />

      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.clients.list.map((c, i) => (
              <div
                key={c}
                className="bento-card bento-card-hover group flex min-h-[160px] flex-col justify-between p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/5 text-accent-gold transition group-hover:bg-accent-gold group-hover:text-accent-gold-foreground">
                    <Building2 className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-bold text-accent-gold/60">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="mt-4 text-lg leading-tight text-primary">{c}</div>
              </div>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-2 gap-6 rounded-3xl bg-secondary/40 p-8 sm:grid-cols-4 md:p-12">
            {[
              [lang === "ar" ? "قطاعات" : "Sectors", "07+"],
              [lang === "ar" ? "عملاء نشطون" : "Active clients", "13+"],
              [lang === "ar" ? "سنوات خبرة" : "Experience", "10+"],
              [lang === "ar" ? "معدل الرضا" : "Satisfaction", "98%"],
            ].map(([label, value]) => (
              <div key={label}>
                <div className="bg-gradient-to-br from-accent-mint to-accent-gold bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
                  {value}
                </div>
                <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
