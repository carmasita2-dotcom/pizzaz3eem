import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";

const SEEN_KEY = "axe_intro_seen";

export function IntroAnimation() {
  const { lang } = useI18n();
  const [show, setShow] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Show once per tab session
    const seen = sessionStorage.getItem(SEEN_KEY);
    if (seen) return;
    setShow(true);
    document.body.style.overflow = "hidden";

    const leaveTimer = setTimeout(() => setLeaving(true), 2600);
    const doneTimer = setTimeout(() => {
      setShow(false);
      document.body.style.overflow = "";
      sessionStorage.setItem(SEEN_KEY, "1");
    }, 3400);

    return () => {
      clearTimeout(leaveTimer);
      clearTimeout(doneTimer);
      document.body.style.overflow = "";
    };
  }, []);

  if (!show) return null;

  const welcome = lang === "ar" ? "مرحباً بكم" : "Welcome to";

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden transition-all duration-700 ease-in-out ${
        leaving ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* Curtain wipes */}
      <div
        className={`absolute inset-x-0 top-0 h-1/2 bg-primary transition-transform duration-[900ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
          leaving ? "-translate-y-full" : "translate-y-0"
        }`}
        style={{ transitionDelay: leaving ? "0ms" : "0ms" }}
      />
      <div
        className={`absolute inset-x-0 bottom-0 h-1/2 bg-primary transition-transform duration-[900ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
          leaving ? "translate-y-full" : "translate-y-0"
        }`}
      />

      {/* Content */}
      <div
        className={`relative z-10 flex flex-col items-center px-6 text-center transition-all duration-700 ${
          leaving ? "opacity-0 scale-95" : "opacity-100 scale-100"
        }`}
      >
        {/* Logo mark */}
        <div className="intro-logo relative flex h-20 w-20 items-center justify-center md:h-24 md:w-24">
          <div className="absolute inset-0 rotate-45 rounded-md bg-accent-gold" />
          <div className="absolute -bottom-2 -right-2 h-8 w-8 rotate-45 rounded-md bg-white/90" />
          <span className="relative font-serif text-3xl font-bold text-primary md:text-4xl">A</span>
        </div>

        {/* Welcome */}
        <p className="intro-welcome mt-8 text-xs font-semibold uppercase tracking-[0.5em] text-accent-gold md:text-sm">
          {welcome}
        </p>

        {/* Brand name with reveal */}
        <h1 className="intro-brand mt-4 overflow-hidden font-serif text-5xl font-bold leading-none text-white md:text-7xl lg:text-8xl">
          <span className="intro-brand-inner inline-block">
            AXE <span className="text-accent-gold">CAPITAL</span>
          </span>
        </h1>

        {/* Gold line */}
        <div className="intro-line mt-8 h-[2px] w-0 bg-accent-gold" />

        <p className="intro-tag mt-6 text-xs uppercase tracking-[0.3em] text-white/60 md:text-sm">
          Financial · Legal · Management
        </p>
      </div>

      <style>{`
        .intro-logo {
          animation: introLogoIn 700ms cubic-bezier(0.16, 1, 0.3, 1) 250ms both;
        }
        .intro-welcome {
          animation: introFadeUp 600ms ease-out 900ms both;
        }
        .intro-brand-inner {
          animation: introBrandUp 800ms cubic-bezier(0.16, 1, 0.3, 1) 1100ms both;
        }
        .intro-line {
          animation: introLineGrow 700ms ease-out 1600ms forwards;
        }
        .intro-tag {
          animation: introFadeUp 600ms ease-out 1900ms both;
        }
        @keyframes introLogoIn {
          0% { opacity: 0; transform: scale(0.4) rotate(-45deg); }
          100% { opacity: 1; transform: scale(1) rotate(0deg); }
        }
        @keyframes introFadeUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes introBrandUp {
          0% { opacity: 0; transform: translateY(100%); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes introLineGrow {
          0% { width: 0; }
          100% { width: 180px; }
        }
      `}</style>
    </div>
  );
}
