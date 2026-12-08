import type { CSSProperties } from "react";
import { AppStoreButton } from "../components/AppStoreButton";
import { Icon, QuestPinGlyph, StarGlyph } from "../components/Icon";
import { Reveal } from "../components/Reveal";
import { useLanguage } from "../i18n";

const POINTS = [
  { left: "8%", delay: "0s", dur: "7s", dx: "20px", size: "h-5 w-5" },
  { left: "24%", delay: "2.4s", dur: "8s", dx: "-24px", size: "h-4 w-4" },
  { left: "46%", delay: "1.1s", dur: "6.5s", dx: "16px", size: "h-6 w-6" },
  { left: "68%", delay: "3.6s", dur: "7.5s", dx: "-18px", size: "h-4 w-4" },
  { left: "88%", delay: "0.6s", dur: "8.5s", dx: "22px", size: "h-5 w-5" },
];

/** A live HTML mock of a quest card sitting on a stylized map. */
function QuestMock() {
  const { t } = useLanguage();
  return (
    <div className="map-grid relative mx-auto h-[26rem] w-full max-w-md overflow-hidden border border-block/30" aria-hidden="true">
      {/* streets */}
      <div className="absolute left-[18%] top-0 h-full w-3 bg-card/70" />
      <div className="absolute left-0 top-[58%] h-3 w-full bg-card/70" />
      <div className="absolute left-[72%] top-0 h-full w-2 rotate-12 bg-card/50" />
      {/* the destination pin */}
      <div className="absolute left-[64%] top-[22%]">
        <span className="pin-pulse absolute -left-3 -top-3 h-6 w-6 border-2 border-accent" />
        <QuestPinGlyph className="relative h-8 w-8 text-accent" />
      </div>
      {/* you */}
      <div className="absolute left-[24%] top-[64%] flex h-7 w-7 items-center justify-center bg-mint text-xs font-black text-night">●</div>
      {POINTS.map((h, i) => (
        <span key={i} className="float-point" style={{ left: h.left, "--delay": h.delay, "--dur": h.dur, "--dx": h.dx } as CSSProperties}>
          <StarGlyph className={h.size} />
        </span>
      ))}
      {/* the mission card */}
      <div className="mission-card absolute inset-x-4 bottom-4 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-muted">{t.hero.mockFrom}</p>
            <p className="display text-3xl">{t.hero.mockTitle}</p>
          </div>
          <span className="chip gap-1 !bg-gold">+3 <StarGlyph className="h-3.5 w-3.5" /></span>
        </div>
        <p className="mt-2 text-sm text-muted">{t.hero.mockPlace} · {t.hero.mockDistance}</p>
      </div>
      <div className="absolute right-3 top-3"><span className="stamp">{t.hero.stamp}</span></div>
    </div>
  );
}

function Hero() {
  const { t } = useLanguage();
  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="chip">{t.hero.badge}</p>
          <h1 className="display mt-5 text-6xl sm:text-7xl lg:text-8xl">{t.hero.tag}</h1>
          <p className="mt-6 max-w-lg text-lg text-muted">{t.hero.sub}</p>
          <div className="mt-8"><AppStoreButton /></div>
        </div>
        <Reveal variant="scale"><QuestMock /></Reveal>
      </div>
    </section>
  );
}

export function Home() {
  const { t } = useLanguage();
  return (
    <>
      <Hero />

      <section id="how" className="scroll-mt-20 border-t border-block/20 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal><h2 className="display text-5xl">{t.how.title}</h2></Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {t.how.steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 120}>
                <div className="mission-card h-full p-6">
                  <span className="display text-6xl text-accent">{i + 1}</span>
                  <h3 className="display mt-2 text-3xl">{step.title}</h3>
                  <p className="mt-3 text-muted">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="scroll-mt-20 border-t border-block/20 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal><h2 className="display text-5xl">{t.features.title}</h2></Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.features.items.map((item, i) => (
              <Reveal key={item.title} delay={(i % 3) * 100}>
                <div className="h-full border border-block/25 bg-card/60 p-6 transition hover:border-accent">
                  <Icon name={item.icon} className="h-7 w-7 text-accent" />
                  <h3 className="display mt-4 text-2xl">{item.title}</h3>
                  <p className="mt-2 text-muted">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="pro" className="scroll-mt-20 border-t border-block/20 py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Reveal>
            <div className="mission-card p-8 sm:p-10" style={{ borderTopColor: "var(--color-gold)" }}>
              <span className="chip" style={{ background: "var(--color-gold)" }}>PRO</span>
              <h2 className="display mt-4 text-5xl">{t.pro.title}</h2>
              <p className="mt-4 max-w-2xl text-muted">{t.pro.text}</p>
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {t.pro.points.map((point) => (
                  <li key={point} className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-mint" />{point}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="faq" className="scroll-mt-20 border-t border-block/20 py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal><h2 className="display text-5xl">{t.faq.title}</h2></Reveal>
          <div className="mt-8 space-y-3">
            {t.faq.items.map((item, i) => (
              <Reveal key={item.q} delay={i * 60}>
                <details className="mission-card p-5">
                  <summary className="cursor-pointer font-semibold">{item.q}</summary>
                  <p className="mt-3 text-white/75">{item.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 flex justify-center"><AppStoreButton /></div>
        </div>
      </section>
    </>
  );
}
