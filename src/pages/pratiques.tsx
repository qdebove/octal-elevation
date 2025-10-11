import Head from "next/head";
import Link from "next/link";
import { InViewFade } from "@/components/InViewFade";
import { useTranslations } from "use-intl";

type Ritual = {
  title: string;
  duration: string;
  environment: string;
  steps: string[];
  benefits: string;
};

type FocusPoint = {
  title: string;
  description: string;
};

type PracticesMessages = {
  META: { TITLE: string; DESCRIPTION: string };
  INTRO: { PILL: string; TITLE: string; DESCRIPTION: string };
  PRACTICES: Ritual[];
  FOCUS: { TITLE: string; POINTS: FocusPoint[] };
  OVERVIEW: { TITLE: string; PARAGRAPH: string; SUBTEXT: string };
  CTA: { TITLE: string; DESCRIPTION: string; PRIMARY: string; SECONDARY: string };
};

export default function PratiquesPage() {
  const t = useTranslations("PRACTICES_PAGE");
  const meta = t.raw("META") as PracticesMessages["META"];
  const intro = t.raw("INTRO") as PracticesMessages["INTRO"];
  const rituals = t.raw("PRACTICES") as PracticesMessages["PRACTICES"];
  const focus = t.raw("FOCUS") as PracticesMessages["FOCUS"];
  const overview = t.raw("OVERVIEW") as PracticesMessages["OVERVIEW"];
  const cta = t.raw("CTA") as PracticesMessages["CTA"];

  return (
    <>
      <Head>
        <title>{meta.TITLE}</title>
        <meta name="description" content={meta.DESCRIPTION} />
      </Head>
      <main className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_bottom_right,rgba(202,219,255,0.28),transparent_65%)]" />
        <section className="section-wrapper grid gap-12 pb-24 pt-32 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-6">
            <p className="oe-pill">{intro.PILL}</p>
            <h1 className="text-4xl oe-text-primary md:text-6xl">{intro.TITLE}</h1>
            <p className="text-lg oe-text-secondary leading-relaxed">{intro.DESCRIPTION}</p>
            <div className="grid gap-6 sm:grid-cols-3">
              {focus.POINTS.map((item, index) => (
                <InViewFade key={item.title} className="glass-panel" delay={index * 80}>
                  <p className="text-sm uppercase tracking-[0.35em] oe-accent-soft">{item.title}</p>
                  <p className="mt-3 text-sm oe-text-secondary leading-relaxed">{item.description}</p>
                </InViewFade>
              ))}
            </div>
          </div>
          <InViewFade className="glass-panel relative overflow-hidden">
            <div className="absolute -left-16 top-12 h-48 w-48 rounded-full bg-[rgba(111,78,242,0.22)] blur-3xl" />
            <div className="absolute -bottom-20 right-0 h-56 w-56 rounded-full bg-[rgba(52,211,153,0.2)] blur-3xl" />
            <div className="relative space-y-4">
              <p className="text-sm uppercase tracking-[0.4em] oe-accent-soft">{overview.TITLE}</p>
              <p className="text-lg oe-text-primary leading-relaxed">{overview.PARAGRAPH}</p>
              <p className="text-sm oe-text-secondary leading-relaxed">{overview.SUBTEXT}</p>
            </div>
          </InViewFade>
        </section>

        <section className="section-wrapper space-y-10">
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <p className="oe-accent-soft text-xs uppercase tracking-[0.4em]">Rituels signatures</p>
            <h2 className="text-3xl oe-text-primary md:text-4xl">Huit immersions pour accorder le vivant</h2>
          </div>
          <div className="grid gap-8">
            {rituals.map((ritual, index) => (
              <InViewFade key={ritual.title} className="glass-panel" delay={index * 80}>
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
                  <div className="lg:w-1/3 space-y-3">
                    <p className="oe-pill w-max px-3 py-1 text-xs tracking-[0.35em]">{ritual.duration}</p>
                    <h3 className="text-3xl oe-text-primary">{ritual.title}</h3>
                    <p className="text-sm oe-accent-soft leading-relaxed">{ritual.environment}</p>
                  </div>
                  <div className="lg:w-2/3 space-y-4">
                    <p className="text-sm oe-text-secondary leading-relaxed">{ritual.benefits}</p>
                    <div>
                      <p className="text-xs uppercase tracking-[0.35em] oe-accent-soft">Déroulé</p>
                      <ul className="mt-3 space-y-2 text-sm oe-text-secondary leading-relaxed">
                        {ritual.steps.map((step) => (
                          <li key={step} className="flex items-start gap-2">
                            <span className="mt-1 inline-block h-2 w-2 flex-shrink-0 rounded-full bg-[var(--oe-brand)]" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </InViewFade>
            ))}
          </div>
        </section>

        <section className="section-wrapper text-center space-y-6">
          <h2 className="text-3xl oe-text-primary md:text-4xl">{cta.TITLE}</h2>
          <p className="mx-auto max-w-2xl text-lg oe-text-secondary leading-relaxed">{cta.DESCRIPTION}</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="mailto:contact@elevation-octale.org" className="oe-btn-primary px-8">
              {cta.PRIMARY}
            </a>
            <Link href="/octaves" className="oe-btn-ghost px-8">
              {cta.SECONDARY}
            </Link>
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
