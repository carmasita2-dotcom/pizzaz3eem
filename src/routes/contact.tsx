import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, Smartphone, Clock, Send, CheckCircle2 } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SiteLayout, PageHero } from "@/components/SiteLayout";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — AXE Capital" },
      { name: "description", content: "Reach the AXE Capital advisory team — office in Alexandria, Egypt. We respond within one business day." },
      { property: "og:title", content: "Contact — AXE Capital" },
      { property: "og:description", content: "Talk to our advisory team." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { t, lang } = useI18n();
  const [sent, setSent] = useState(false);

  return (
    <SiteLayout>
      <PageHero
        eyebrow={t.contact.eyebrow}
        title={
          <>
            {lang === "ar" ? "لنبدأ " : "Let's start a "}
            <span className="bg-gradient-to-r from-accent-mint to-accent-gold bg-clip-text text-transparent">
              {lang === "ar" ? "الحوار." : "conversation."}
            </span>
          </>
        }
        subtitle={t.contact.subtitle}
      />

      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
            {/* Contact info cards */}
            <div className="space-y-5 lg:col-span-2">
              <InfoCard icon={<MapPin className="h-5 w-5" />} label={lang === "ar" ? "العنوان" : "Address"}>
                <p className="text-sm leading-relaxed text-foreground/80">{t.footer.address}</p>
              </InfoCard>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
                <InfoCard icon={<Phone className="h-5 w-5" />} label={lang === "ar" ? "أرضي" : "Landline"}>
                  <a href="tel:+2033555888" dir="ltr" className="text-lg font-medium text-primary hover:text-accent-gold">
                    03 / 3555888
                  </a>
                </InfoCard>
                <InfoCard icon={<Smartphone className="h-5 w-5" />} label={lang === "ar" ? "موبايل" : "Mobile"}>
                  <div className="flex flex-col gap-1" dir="ltr">
                    <a href="tel:+201000135040" className="text-lg font-medium text-primary hover:text-accent-gold">0100 013 5040</a>
                    <a href="tel:+201151548240" className="text-lg font-medium text-primary hover:text-accent-gold">0115 154 8240</a>
                  </div>
                </InfoCard>
              </div>
              <InfoCard icon={<Clock className="h-5 w-5" />} label={t.contact.hours}>
                <p className="text-sm text-foreground/80">{t.contact.hoursValue}</p>
              </InfoCard>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary-glow p-8 text-primary-foreground md:p-12">
                <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent-mint/20 blur-3xl" />
                <div className="relative">
                  <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent-mint">
                    {lang === "ar" ? "أرسل رسالة" : "Send a message"}
                  </div>
                  <h2 className="mt-3 text-3xl leading-tight text-primary-foreground text-balance md:text-4xl">
                    {lang === "ar" ? "نرد خلال يوم عمل واحد." : "We reply within one business day."}
                  </h2>

                  {sent ? (
                    <div className="mt-8 flex items-center gap-3 rounded-2xl bg-accent-mint/15 p-6 text-accent-mint">
                      <CheckCircle2 className="h-6 w-6 shrink-0" />
                      <div>{lang === "ar" ? "تم الإرسال — سنعود إليك قريباً." : "Sent — we'll be in touch shortly."}</div>
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        const fd = new FormData(e.currentTarget);
                        const name = String(fd.get("name") || "").trim();
                        const email = String(fd.get("email") || "").trim();
                        const phone = String(fd.get("phone") || "").trim();
                        const message = String(fd.get("message") || "").trim();
                        const isAr = lang === "ar";
                        const lines = isAr
                          ? [
                              "رسالة جديدة من موقع AXE Capital",
                              name && `الاسم: ${name}`,
                              email && `البريد: ${email}`,
                              phone && `الهاتف: ${phone}`,
                              message && `الرسالة: ${message}`,
                            ]
                          : [
                              "New message from AXE Capital website",
                              name && `Name: ${name}`,
                              email && `Email: ${email}`,
                              phone && `Phone: ${phone}`,
                              message && `Message: ${message}`,
                            ];
                        const text = lines.filter(Boolean).join("\n");
                        const waNumber = "201000135040";
                        window.open(
                          `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`,
                          "_blank",
                          "noopener,noreferrer"
                        );
                        setSent(true);
                      }}
                      className="mt-8 space-y-4"
                    >
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Field label={t.contact.formName} name="name" required />
                        <Field label={t.contact.formEmail} name="email" type="email" required />
                      </div>
                      <Field label={t.contact.formPhone} name="phone" type="tel" />
                      <Field label={t.contact.formMessage} name="message" textarea required />
                      <button
                        type="submit"
                        className="mt-2 inline-flex items-center gap-3 rounded-full bg-accent-gold px-7 py-4 text-xs font-bold uppercase tracking-[0.25em] text-accent-gold-foreground transition hover:brightness-110"
                      >
                        {t.contact.formSubmit}
                        <Send className="h-4 w-4" />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function InfoCard({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="bento-card bento-card-hover p-6">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/5 text-accent-gold">{icon}</div>
      <div className="mt-4 text-[10px] font-bold uppercase tracking-[0.3em] text-accent-gold">{label}</div>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  textarea,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  textarea?: boolean;
  required?: boolean;
}) {
  const cls =
    "w-full rounded-xl border border-primary-foreground/15 bg-primary-foreground/[0.05] px-4 py-3.5 text-sm text-primary-foreground placeholder:text-primary-foreground/40 outline-none transition focus:border-accent-mint focus:bg-primary-foreground/[0.08]";
  return (
    <label className="block">
      <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.25em] text-primary-foreground/60">
        {label}
      </span>
      {textarea ? (
        <textarea name={name} required={required} rows={4} className={cls} />
      ) : (
        <input name={name} type={type} required={required} className={cls} />
      )}
    </label>
  );
}
