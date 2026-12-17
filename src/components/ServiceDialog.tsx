import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Check, Sparkles, ArrowUpRight, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import type { ComponentType } from "react";

interface ServiceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  index: number;
  Icon: ComponentType<{ className?: string }>;
}

export function ServiceDialog({ open, onOpenChange, index, Icon }: ServiceDialogProps) {
  const { t, lang } = useI18n();
  if (index < 0) return null;
  const item = t.services.items[index];
  const detail = t.services.details[index];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-3xl max-h-[92vh] overflow-y-auto border-0 bg-background p-0 sm:rounded-3xl [&>button]:hidden"
      >
        {/* HEADER */}
        <div className="relative overflow-hidden bg-primary p-8 text-primary-foreground sm:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent-mint/20 blur-3xl" />
          <div className="pointer-events-none absolute -left-16 -bottom-16 h-56 w-56 rounded-full bg-accent-gold/20 blur-3xl" />

          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="absolute end-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground transition hover:bg-primary-foreground/20"
            aria-label={lang === "ar" ? "إغلاق" : "Close"}
          >
            <X className="h-5 w-5" />
          </button>

          <div className="relative">
            <div className="mb-5 inline-flex items-center gap-3">
              <span className="h-px w-8 bg-accent-mint" />
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent-mint">
                {String(index + 1).padStart(2, "0")} · {t.services.eyebrow}
              </span>
            </div>
            <div className="flex items-start gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-accent-mint/30 bg-primary-foreground/5 text-accent-mint">
                <Icon className="h-8 w-8" />
              </div>
              <div className="min-w-0 flex-1">
                <DialogHeader className="space-y-0 text-start">
                  <DialogTitle className="text-3xl leading-tight text-primary-foreground text-balance sm:text-4xl md:text-5xl">
                    {item.title}
                  </DialogTitle>
                  <DialogDescription className="mt-4 text-base leading-relaxed text-primary-foreground/75 sm:text-lg">
                    {item.desc}
                  </DialogDescription>
                </DialogHeader>
              </div>
            </div>
          </div>
        </div>

        {/* BODY */}
        <div className="space-y-10 p-8 sm:p-10">
          {/* INTRO */}
          <div>
            <div className="mb-4 inline-flex items-center gap-3">
              <Sparkles className="h-4 w-4 text-accent-gold" />
              <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-accent-gold">
                {t.services.detailWhat}
              </span>
            </div>
            <p className="text-xl leading-relaxed text-primary sm:text-2xl">{detail.intro}</p>
          </div>

          {/* HIGHLIGHTS */}
          <div>
            <div className="mb-5 inline-flex items-center gap-3">
              <span className="h-px w-8 bg-accent-gold" />
              <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-accent-gold">
                {t.services.detailHighlights}
              </span>
            </div>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {detail.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-4 rounded-2xl border border-border bg-secondary/40 p-4"
                >
                  <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-mint/15 text-accent-mint">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="text-base leading-relaxed text-primary sm:text-lg">{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* APPROACH */}
          <div className="rounded-2xl bg-secondary/50 p-6 sm:p-8">
            <div className="mb-4 inline-flex items-center gap-3">
              <span className="h-px w-8 bg-accent-gold" />
              <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-accent-gold">
                {t.services.detailApproach}
              </span>
            </div>
            <p className="text-lg leading-relaxed text-primary sm:text-xl">{detail.approach}</p>
          </div>

          {/* CTA */}
          <Link
            to="/contact"
            onClick={() => onOpenChange(false)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent-gold px-8 py-4 text-xs font-bold uppercase tracking-[0.25em] text-accent-gold-foreground transition hover:brightness-110 sm:w-auto"
          >
            {t.services.detailCta}
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
          </Link>
        </div>
      </DialogContent>
    </Dialog>
  );
}
