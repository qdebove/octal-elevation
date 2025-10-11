import Head from "next/head";
import { InViewFade } from "@/components/InViewFade";
import { useTranslations } from "use-intl";

type HeroStat = {
  label: string;
  value: string;
  detail: string;
};

type HeroContent = {
  PILL: string;
  TITLE: string;
  DESCRIPTION: string;
  PRIMARY_CTA: string;
  SECONDARY_CTA: string;
  STATS: HeroStat[];
  MANIFEST: {
    PILL: string;
    QUOTE: string;
    ATTRIBUTION: string;
    POINTS: string[];
  };
};

type TimelineItem = {
  year: string;
  title: string;
  description: string;
};

type Foundation = {
  domain: string;
  symbol: string;
};

type OctaveSummary = {
  level: string;
  title: string;
  frequency: string;
  focus: string;
};

type PracticeSummary = {
  title: string;
  duration: string;
  description: string;
  intention: string;
};

type Figure = {
  name: string;
  years: string;
  role: string;
  description: string;
  epithet: string;
};

type Quote = {
  quote: string;
  author: string;
  source: string;
};

type HomeMessages = {
  META: {
    TITLE: string;
    DESCRIPTION: string;
  };
  HERO: HeroContent;
  ORIGINS: {
    PILL: string;
    TITLE: string;
    DESCRIPTION: string;
    CARDS: { title: string; description: string }[];
    TIMELINE: { title: string; description: string }[];
  };
  FOUNDATIONS: {
    PILL: string;
    TITLE: string;
    DESCRIPTION: string;
    LIST: Foundation[];
  };
  OCTAVES: {
    PILL: string;
    TITLE: string;
    DESCRIPTION: string;
    LIST: OctaveSummary[];
  };
  PRACTICES: {
    PILL: string;
    TITLE: string;
    DESCRIPTION: string;
    LIST: PracticeSummary[];
  };
  FIGURES: {
    PILL: string;
    TITLE: string;
    DESCRIPTION: string;
    LIST: Figure[];
  };
  VISION: {
    PILL: string;
    TITLE: string;
    DESCRIPTION: string;
    POINTS: string[];
    QUOTES: Quote[];
  };
  HERITAGE: {
    PILL: string;
    TITLE: string;
    DESCRIPTION: string;
    TIMELINE: TimelineItem[];
  };
  CTA: {
    TITLE: string;
    DESCRIPTION: string;
    PRIMARY: string;
    SECONDARY: string;
  };
};

export default function Home() {
  const t = useTranslations("HOME");
  const meta = t.raw("META") as HomeMessages["META"];
  const hero = t.raw("HERO") as HeroContent;
  const origins = t.raw("ORIGINS") as HomeMessages["ORIGINS"];
  const foundations = t.raw("FOUNDATIONS") as HomeMessages["FOUNDATIONS"];
  const octaves = t.raw("OCTAVES") as HomeMessages["OCTAVES"];
  const practices = t.raw("PRACTICES") as HomeMessages["PRACTICES"];
  const figures = t.raw("FIGURES") as HomeMessages["FIGURES"];
  const vision = t.raw("VISION") as HomeMessages["VISION"];
  const heritage = t.raw("HERITAGE") as HomeMessages["HERITAGE"];
  const cta = t.raw("CTA") as HomeMessages["CTA"];

  return (
    <>
      <Head>
        <title>{meta.TITLE}</title>
        <meta name="description" content={meta.DESCRIPTION} />
      </Head>
      <main>
        <section id="hero" className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(120,149,255,0.2),_transparent_60%)]" />
          <div className="section-wrapper grid gap-16 pb-24 pt-32 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="oe-pill">{hero.PILL}</p>
              <h1 className="mt-6 text-4xl leading-tight oe-text-primary md:text-6xl">
                {hero.TITLE}
              </h1>
              <p className="mt-6 max-w-2xl text-lg oe-text-secondary leading-relaxed">
                {hero.DESCRIPTION}
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a href="#octaves" className="oe-btn-primary">
                  {hero.PRIMARY_CTA}
                </a>
                <a href="#pratiques" className="oe-btn-ghost">
                  {hero.SECONDARY_CTA}
                </a>
              </div>
              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {hero.STATS.map((item, index) => (
                  <InViewFade key={item.label} className="glass-panel" delay={index * 60}>
                    <p className="text-xs uppercase tracking-[0.3em] oe-accent-soft">{item.label}</p>
                    <p className="mt-4 text-3xl font-semibold oe-text-primary">{item.value}</p>
                    <p className="mt-2 text-sm oe-text-secondary leading-relaxed">{item.detail}</p>
                  </InViewFade>
                ))}
              </div>
            </div>
            <InViewFade className="glass-panel relative overflow-hidden">
              <div className="absolute -right-10 top-10 h-40 w-40 rounded-full bg-[rgba(111,78,242,0.18)] blur-3xl" />
              <div className="absolute -bottom-8 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-[rgba(52,211,153,0.18)] blur-3xl" />
              <div className="relative space-y-6">
                <p className="text-sm uppercase tracking-[0.6em] oe-accent-soft">{hero.MANIFEST.PILL}</p>
                <p className="text-xl oe-text-primary leading-relaxed">« {hero.MANIFEST.QUOTE} »</p>
                <p className="text-sm oe-text-secondary">{hero.MANIFEST.ATTRIBUTION}</p>
                <div className="mt-8 space-y-4 text-sm oe-text-secondary leading-relaxed">
                  {hero.MANIFEST.POINTS.map((point) => (
                    <div key={point} className="flex items-start gap-3">
                      <span
                        className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full"
                        style={{ backgroundColor: "var(--oe-brand)" }}
                      />
                      <p>{point}</p>
                    </div>
                  ))}
                </div>
              </div>
            </InViewFade>
          </div>
        </section>

        <section id="origines">
          <div className="section-wrapper grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <p className="oe-accent-soft text-xs uppercase tracking-[0.4em]">{origins.PILL}</p>
              <h2 className="text-3xl oe-text-primary md:text-4xl">{origins.TITLE}</h2>
              <p className="text-lg oe-text-secondary leading-relaxed">{origins.DESCRIPTION}</p>
              <div className="grid gap-6 sm:grid-cols-2">
                {origins.CARDS.map((card) => (
                  <InViewFade key={card.title} className="oe-subcard">
                    <h3 className="text-xl oe-text-primary">{card.title}</h3>
                    <p className="mt-3 text-sm oe-text-secondary leading-relaxed">{card.description}</p>
                  </InViewFade>
                ))}
              </div>
            </div>
            <InViewFade className="glass-panel space-y-6">
              <h3 className="text-xl oe-text-primary">Chronologie 1975 – 1982</h3>
              <div className="space-y-5 text-sm oe-text-secondary leading-relaxed">
                {origins.TIMELINE.map((entry) => (
                  <div key={entry.title}>
                    <p className="font-semibold oe-accent-soft">{entry.title}</p>
                    <p>{entry.description}</p>
                  </div>
                ))}
              </div>
            </InViewFade>
          </div>
        </section>

        <section id="fondements" className="relative">
          <div className="absolute inset-x-0 top-0 -z-10 h-full bg-gradient-to-b from-[rgba(111,78,242,0.08)] via-transparent" />
          <div className="section-wrapper space-y-12">
            <div className="mx-auto max-w-3xl text-center space-y-4">
              <p className="oe-accent-soft text-xs uppercase tracking-[0.4em]">{foundations.PILL}</p>
              <h2 className="text-3xl oe-text-primary md:text-4xl">{foundations.TITLE}</h2>
              <p className="text-lg oe-text-secondary leading-relaxed">{foundations.DESCRIPTION}</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {foundations.LIST.map((item, index) => (
                <InViewFade key={item.domain} className="glass-panel h-full" delay={index * 40}>
                  <p className="text-sm uppercase tracking-[0.3em] oe-accent-soft">{item.domain}</p>
                  <p className="mt-4 text-sm oe-text-secondary leading-relaxed">{item.symbol}</p>
                </InViewFade>
              ))}
            </div>
          </div>
        </section>

        <section id="octaves" className="relative">
          <div className="section-wrapper space-y-10">
            <div className="mx-auto max-w-3xl text-center space-y-4">
              <p className="oe-accent-soft text-xs uppercase tracking-[0.4em]">{octaves.PILL}</p>
              <h2 className="text-3xl oe-text-primary md:text-4xl">{octaves.TITLE}</h2>
              <p className="text-lg oe-text-secondary leading-relaxed">{octaves.DESCRIPTION}</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {octaves.LIST.map((octave, index) => (
                <InViewFade key={octave.title} className="glass-panel h-full" delay={index * 40}>
                  <p className="text-sm uppercase tracking-[0.3em] oe-accent-soft">
                    Niveau {octave.level}
                  </p>
                  <h3 className="mt-3 text-2xl oe-text-primary">{octave.title}</h3>
                  <p className="mt-2 text-sm oe-accent-soft">{octave.frequency}</p>
                  <p className="mt-4 text-sm oe-text-secondary leading-relaxed">{octave.focus}</p>
                </InViewFade>
              ))}
            </div>
          </div>
        </section>

        <section id="pratiques" className="relative">
          <div className="absolute inset-x-0 top-0 -z-10 h-full bg-gradient-to-b from-[rgba(255,198,234,0.12)] via-transparent" />
          <div className="section-wrapper space-y-12">
            <div className="mx-auto max-w-3xl text-center space-y-4">
              <p className="oe-accent-soft text-xs uppercase tracking-[0.4em]">{practices.PILL}</p>
              <h2 className="text-3xl oe-text-primary md:text-4xl">{practices.TITLE}</h2>
              <p className="text-lg oe-text-secondary leading-relaxed">{practices.DESCRIPTION}</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {practices.LIST.map((practice, index) => (
                <InViewFade key={practice.title} className="glass-panel h-full" delay={index * 60}>
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-2xl oe-text-primary">{practice.title}</h3>
                    <span className="oe-pill px-3 py-1 text-[0.65rem] tracking-[0.4em]">
                      {practice.duration}
                    </span>
                  </div>
                  <p className="mt-4 text-sm oe-text-secondary leading-relaxed">{practice.description}</p>
                  <p className="mt-3 text-sm oe-accent-soft leading-relaxed">{practice.intention}</p>
                </InViewFade>
              ))}
            </div>
          </div>
        </section>

        <section id="figures" className="relative">
          <div className="section-wrapper space-y-12">
            <div className="mx-auto max-w-3xl text-center space-y-4">
              <p className="oe-accent-soft text-xs uppercase tracking-[0.4em]">{figures.PILL}</p>
              <h2 className="text-3xl oe-text-primary md:text-4xl">{figures.TITLE}</h2>
              <p className="text-lg oe-text-secondary leading-relaxed">{figures.DESCRIPTION}</p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {figures.LIST.map((figure, index) => (
                <InViewFade key={figure.name} className="glass-panel h-full space-y-4" delay={index * 80}>
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] oe-accent-soft">{figure.epithet}</p>
                    <h3 className="mt-2 text-2xl oe-text-primary">{figure.name}</h3>
                    <p className="text-xs uppercase tracking-[0.3em] oe-text-secondary">{figure.years}</p>
                  </div>
                  <p className="text-sm oe-accent-soft leading-relaxed">{figure.role}</p>
                  <p className="text-sm oe-text-secondary leading-relaxed">{figure.description}</p>
                </InViewFade>
              ))}
            </div>
          </div>
        </section>

        <section id="vision" className="relative">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,_rgba(120,149,255,0.15),_transparent_70%)]" />
          <div className="section-wrapper grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-6">
              <p className="oe-accent-soft text-xs uppercase tracking-[0.4em]">{vision.PILL}</p>
              <h2 className="text-3xl oe-text-primary md:text-4xl">{vision.TITLE}</h2>
              <p className="text-lg oe-text-secondary leading-relaxed">{vision.DESCRIPTION}</p>
              <ul className="space-y-4 text-sm oe-text-secondary leading-relaxed">
                {vision.POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span
                      className="mt-1 inline-flex h-2.5 w-2.5 flex-shrink-0 rounded-full"
                      style={{ backgroundColor: "var(--oe-brand)" }}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-panel space-y-6">
              {vision.QUOTES.map((item, index) => (
                <InViewFade
                  key={item.quote}
                  className="space-y-3 border-l-2 border-[var(--oe-pill-border)] pl-6"
                  delay={index * 100}
                >
                  <p className="text-lg oe-text-primary leading-relaxed">« {item.quote} »</p>
                  <p className="text-sm oe-accent-soft">{item.author}</p>
                  <p className="text-xs uppercase tracking-[0.3em] oe-text-secondary">{item.source}</p>
                </InViewFade>
              ))}
            </div>
          </div>
        </section>

        <section id="heritage" className="relative">
          <div className="section-wrapper space-y-12">
            <div className="mx-auto max-w-3xl text-center space-y-4">
              <p className="oe-accent-soft text-xs uppercase tracking-[0.4em]">{heritage.PILL}</p>
              <h2 className="text-3xl oe-text-primary md:text-4xl">{heritage.TITLE}</h2>
              <p className="text-lg oe-text-secondary leading-relaxed">{heritage.DESCRIPTION}</p>
            </div>
            <div className="relative mx-auto max-w-4xl">
              <div className="absolute left-3 h-full w-px bg-[var(--oe-pill-border)] sm:left-1/2" />
              <div className="space-y-12">
                {heritage.TIMELINE.map((step, index) => (
                  <div
                    key={step.year}
                    className={`relative flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-8 ${
                      index % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                    }`}
                  >
                    <div className="sm:w-1/2">
                      <InViewFade className="glass-panel">
                        <p className="text-sm uppercase tracking-[0.3em] oe-accent-soft">{step.year}</p>
                        <h3 className="mt-2 text-xl oe-text-primary">{step.title}</h3>
                        <p className="mt-3 text-sm oe-text-secondary leading-relaxed">{step.description}</p>
                      </InViewFade>
                    </div>
                    <div className="hidden sm:flex sm:w-1/2 sm:items-center sm:justify-center">
                      <div
                        className="flex h-3 w-3 rounded-full border bg-[var(--oe-sky)]"
                        style={{
                          borderColor: "var(--oe-brand)",
                          boxShadow: "0 0 0 6px var(--oe-highlight)",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="relative">
          <div className="section-wrapper text-center space-y-6">
            <h2 className="text-3xl oe-text-primary md:text-4xl">{cta.TITLE}</h2>
            <p className="mx-auto max-w-2xl text-lg oe-text-secondary leading-relaxed">{cta.DESCRIPTION}</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a href="mailto:contact@elevation-octale.org" className="oe-btn-primary px-8">
                {cta.PRIMARY}
              </a>
              <a href="#origines" className="oe-btn-ghost px-8">
                {cta.SECONDARY}
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export async function getStaticProps(context: { locale: string }) {
  return {
    props: {
      messages: (await import(`../../messages/${context.locale}.json`)).default,
      locale: context.locale,
    },
  };
}
