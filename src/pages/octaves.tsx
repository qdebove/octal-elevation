import Head from "next/head";
import Link from "next/link";
import { InViewFade } from "@/components/InViewFade";
import { useTranslations } from "use-intl";

type OctaveDetail = {
  level: number;
  name: string;
  frequency: string;
  element: string;
  archetype: string;
  description: string;
  practices: string[];
  mantra: string;
};

type Bridge = {
  title: string;
  description: string;
};

type PathSection = {
  title: string;
  steps: string[];
};

type OctavesMessages = {
  META: { TITLE: string; DESCRIPTION: string };
  INTRO: { PILL: string; TITLE: string; DESCRIPTION: string };
  DETAILS: OctaveDetail[];
  BRIDGES: Bridge[];
  PATH: PathSection[];
  CTA: { TITLE: string; DESCRIPTION: string; BUTTON: string };
};

export default function OctavesPage() {
  const t = useTranslations("OCTAVES_PAGE");
  const meta = t.raw("META") as OctavesMessages["META"];
  const intro = t.raw("INTRO") as OctavesMessages["INTRO"];
  const details = t.raw("DETAILS") as OctavesMessages["DETAILS"];
  const bridges = t.raw("BRIDGES") as OctavesMessages["BRIDGES"];
  const path = t.raw("PATH") as OctavesMessages["PATH"];
  const cta = t.raw("CTA") as OctavesMessages["CTA"];

  return (
    <>
      <Head>
        <title>{meta.TITLE}</title>
        <meta name="description" content={meta.DESCRIPTION} />
      </Head>
      <main className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(255,214,239,0.2),transparent_55%)]" />
        <section className="section-wrapper grid gap-12 pb-24 pt-32 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <p className="oe-pill">{intro.PILL}</p>
            <h1 className="text-4xl oe-text-primary md:text-6xl">{intro.TITLE}</h1>
            <p className="text-lg oe-text-secondary leading-relaxed">{intro.DESCRIPTION}</p>
            <div className="grid gap-6 sm:grid-cols-2">
              {bridges.map((bridge, index) => (
                <InViewFade key={bridge.title} className="glass-panel" delay={index * 60}>
                  <h3 className="text-xl oe-text-primary">{bridge.title}</h3>
                  <p className="mt-3 text-sm oe-text-secondary leading-relaxed">{bridge.description}</p>
                </InViewFade>
              ))}
            </div>
          </div>
          <InViewFade className="glass-panel space-y-6">
            <h3 className="text-xl oe-text-primary">{cta.TITLE}</h3>
            <p className="text-sm oe-text-secondary leading-relaxed">{cta.DESCRIPTION}</p>
            <Link href="/pratiques" className="oe-btn-primary inline-flex w-max">
              {cta.BUTTON}
            </Link>
          </InViewFade>
        </section>

        <section className="section-wrapper space-y-10">
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <p className="oe-accent-soft text-xs uppercase tracking-[0.4em]">Cartographie complète</p>
            <h2 className="text-3xl oe-text-primary md:text-4xl">{meta.TITLE}</h2>
          </div>
          <div className="grid gap-8">
            {details.map((octave, index) => (
              <InViewFade key={octave.level} className="glass-panel" delay={index * 80}>
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
                  <div className="lg:w-1/3 space-y-3">
                    <p className="oe-pill w-max px-3 py-1 text-xs tracking-[0.35em]">Niveau {octave.level}</p>
                    <h3 className="text-3xl oe-text-primary">{octave.name}</h3>
                    <p className="text-sm oe-accent-soft">{octave.frequency} • {octave.element}</p>
                    <p className="text-sm oe-text-secondary leading-relaxed">{octave.archetype}</p>
                  </div>
                  <div className="lg:w-2/3 space-y-4">
                    <p className="text-sm oe-text-secondary leading-relaxed">{octave.description}</p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="space-y-2">
                        <p className="text-xs uppercase tracking-[0.35em] oe-accent-soft">Rituels clés</p>
                        <ul className="space-y-2 text-sm oe-text-secondary leading-relaxed">
                          {octave.practices.map((practice) => (
                            <li key={practice} className="flex items-start gap-2">
                              <span className="mt-1 inline-block h-2 w-2 flex-shrink-0 rounded-full bg-[var(--oe-brand)]" />
                              <span>{practice}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <p className="text-xs uppercase tracking-[0.35em] oe-accent-soft">Mantra</p>
                        <p className="text-sm oe-text-primary leading-relaxed">{octave.mantra}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </InViewFade>
            ))}
          </div>
        </section>

        <section className="section-wrapper space-y-10">
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <p className="oe-accent-soft text-xs uppercase tracking-[0.4em]">Traverser les seuils</p>
            <h2 className="text-3xl oe-text-primary md:text-4xl">Du diagnostic à la résonance</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {path.map((phase, index) => (
              <InViewFade key={phase.title} className="glass-panel h-full" delay={index * 80}>
                <p className="text-sm uppercase tracking-[0.35em] oe-accent-soft">{phase.title}</p>
                <ul className="mt-4 space-y-2 text-sm oe-text-secondary leading-relaxed">
                  {phase.steps.map((step) => (
                    <li key={step} className="flex items-start gap-2">
                      <span className="mt-1 inline-block h-2 w-2 flex-shrink-0 rounded-full bg-[var(--oe-brand)]" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </InViewFade>
            ))}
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
