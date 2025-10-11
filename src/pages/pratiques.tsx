import Head from "next/head";
import Link from "next/link";

const rituals = [
  {
    title: "Le Bain Octal",
    duration: "64 minutes",
    octave: "4 → 6",
    ambiance: "Bols de cristal, harpe laser et nappes binaurales",
    description:
      "Immersion progressive dans une suite de huit mouvements sonores. Chaque segment de huit minutes synchronise respiration, rythme cardiaque et activité cérébrale.",
    steps: [
      "Ouverture par un bourdon à 8 Hz et respiration guidée",
      "Montée orchestrale avec voix harmoniques pour activer le cœur",
      "Phase de silence suspendu avant la réintégration corporelle",
    ],
    intention: "Réaccorder le système nerveux autonome et clarifier l’intention de guérison.",
  },
  {
    title: "Spirale de l’Être",
    duration: "8 tours",
    octave: "1 → 5",
    ambiance: "Tambours chamaniques, cloches tubulaires, parfum de cèdre",
    description:
      "Parcours kinesthésique où le participant marche sur une spirale dessinée au sol. Chaque tour correspond à une octave et active une respiration dédiée.",
    steps: [
      "Ancrage des pieds nus et salut aux quatre directions",
      "Respiration en huit temps sur chaque quadrant de la spirale",
      "Verbalisation d’un engagement au centre puis marche de retour",
    ],
    intention: "Transformer un défi concret en chemin de croissance incarné.",
  },
  {
    title: "Octave Verbale",
    duration: "8 répétitions",
    octave: "6",
    ambiance: "Microphones ruban, synthétiseur modulaire, bougies indigo",
    description:
      "Rituel de reprogrammation sonore. Un leitmotiv est prononcé sur huit expirations en respectant une modulation précise de la voix et de la posture.",
    steps: [
      "Diagnostic linguistique pour repérer les croyances limitantes",
      "Écriture d’un mantram octal conjugué au présent",
      "Enregistrement et écoute immersive pour ancrer la nouvelle trame",
    ],
    intention: "Réécrire les scripts internes et libérer la créativité verbale.",
  },
  {
    title: "Carte Octale",
    duration: "Session de 2 h",
    octave: "1 → 8",
    ambiance: "Table lumineuse, pigments aquarelles, projecteurs fractals",
    description:
      "Diagnostic vibratoire utilisant un mandala en lemniscate. Les participants placent des marqueurs colorés pour visualiser leur circulation énergétique.",
    steps: [
      "Entretien d’écoute active avec un Accordeur",
      "Placement des repères émotionnels et corporels sur la carte",
      "Lecture symbolique et proposition d’un protocole personnalisé",
    ],
    intention: "Cartographier la dynamique du moment pour orienter les pratiques à venir.",
  },
  {
    title: "Mandala des Octaves",
    duration: "3 soirées",
    octave: "Collectif",
    ambiance: "Chœur polyphonique, vidéo-mapping, encens de garrigue",
    description:
      "Travail de groupe où huit participants incarnent chacun une octave. Ensemble, ils créent une fresque sonore et picturale qui reflète leur expérience partagée.",
    steps: [
      "Distribution des rôles et partage des intentions individuelles",
      "Improvisation guidée avec instruments acoustiques et numériques",
      "Synthèse visuelle et écriture d’un manifeste commun",
    ],
    intention: "Renforcer la cohésion d’un collectif en révélant la complémentarité des fréquences.",
  },
  {
    title: "Veille de l’Œil Octal",
    duration: "Nuit complète",
    octave: "7",
    ambiance: "Silence nocturne, projections célestes, huiles essentielles de lotus",
    description:
      "Veillée contemplative où l’on observe les phosphènes et les rêves éveillés. Les guides utilisent des sons subtils pour orienter la conscience vers la clairvoyance.",
    steps: [
      "Préparation du sommeil lucide par relaxation profonde",
      "Observation guidée des visions et consignation immédiate",
      "Intégration au lever par dessin et partage d’insights",
    ],
    intention: "Affiner la vision intérieure et recevoir des images directrices.",
  },
  {
    title: "Chœur des Huit Souffles",
    duration: "Atelier de 6 h",
    octave: "4 → 8",
    ambiance: "Voix humaines, soufflets d’orgue, vibrations de kalimba",
    description:
      "Exploration vocale collective. Huit personnes chantent simultanément des motifs inspirés de chaque octave pour générer un champ harmonique enveloppant.",
    steps: [
      "Echauffement respiratoire sur huit modes de souffle",
      "Composition instantanée guidée par un chef d’onde",
      "Enregistrement en cercle et écoute tactile sur transducteurs",
    ],
    intention: "Créer une matrice sonore qui soutient la transformation du groupe.",
  },
  {
    title: "Pilier du Silence",
    duration: "Retraite de 24 h",
    octave: "8",
    ambiance: "Chambre anéchoïque, pierres d’obsidienne, eau de source",
    description:
      "Plongée dans un silence total ponctué de pulsations infra-sonores. Le corps apprend à percevoir les micro-sons internes et à s’abandonner à la fréquence universelle.",
    steps: [
      "Entrée cérémonielle avec dépouillement des objets personnels",
      "Séances de méditation alternées avec marches conscientes",
      "Réveil sonore doux et rituel d’offrande aux directions",
    ],
    intention: "Toucher l’état de vacuité chantante et revenir au monde en conscience.",
  },
];

const preparation = [
  {
    title: "Accueil vibratoire",
    description:
      "Diagnostic rapide de la fréquence dominante et diffusion d’un parfum d’accueil. Les Accordeurs utilisent un carillon octal pour saluer les nouveaux venus.",
  },
  {
    title: "Ancrage corporel",
    description:
      "Micro-étirements sur huit temps, hydratation avec eau dynamisée et prise de pouls. L’objectif est de stabiliser le système nerveux avant la séance.",
  },
  {
    title: "Intention claire",
    description:
      "Écriture d’une intention sur un carnet en forme de lemniscate. Elle sera revisitée en fin de pratique pour mesurer la transformation.",
  },
];

const integration = [
  {
    title: "Débriefing octal",
    description:
      "Retour guidé en huit questions : sensation corporelle, émotion, image, couleur, son, parole, action et gratitude.",
  },
  {
    title: "Prescription vibratoire",
    description:
      "Envoi d’un protocole sur huit jours comprenant respirations, écoutes sonores et gestes symboliques personnalisés.",
  },
  {
    title: "Ancrage communautaire",
    description:
      "Invitation à partager l’expérience dans le cercle des Accordeurs pour prolonger la vibration et recevoir un soutien mutuel.",
  },
];

export default function PratiquesPage() {
  return (
    <>
      <Head>
        <title>Rituels Octaux • Pratiques immersives</title>
        <meta
          name="description"
          content="Plongez dans les rituels phares de l’Élévation Octale : Bain Octal, Spirale de l’Être, Octave Verbale et bien plus encore."
        />
      </Head>
      <main className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_bottom_right,rgba(202,219,255,0.28),transparent_65%)]" />
        <section className="section-wrapper grid gap-12 pb-24 pt-32 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-6">
            <p className="oe-pill">RITUELS IMMERSIFS</p>
            <h1 className="text-4xl oe-text-primary md:text-6xl">Les pratiques signatures des Accordeurs</h1>
            <p className="text-lg oe-text-secondary leading-relaxed">
              Chaque rituel octal est une composition sensible mêlant sons, gestes et intentions. Ils s’adaptent à ton octave du
              moment, que tu cherches l’ancrage, la libération émotionnelle ou l’accès aux visions.
            </p>
            <div className="grid gap-6 sm:grid-cols-3">
              {preparation.map((item, index) => (
                <div
                  key={item.title}
                  className="glass-panel animate-eight-loop [animation-delay:calc(var(--index,0)*0.7s)]"
                  style={{
                    // @ts-expect-error css variable typing
                    "--index": index,
                  }}
                >
                  <p className="text-sm uppercase tracking-[0.35em] oe-accent-soft">{item.title}</p>
                  <p className="mt-3 text-sm oe-text-secondary leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-panel relative overflow-hidden">
            <div className="absolute -left-16 top-12 h-48 w-48 rounded-full bg-[rgba(111,78,242,0.22)] blur-3xl" />
            <div className="absolute -bottom-20 right-0 h-56 w-56 rounded-full bg-[rgba(52,211,153,0.2)] blur-3xl" />
            <div className="relative space-y-4">
              <p className="text-sm uppercase tracking-[0.4em] oe-accent-soft">Huit principes</p>
              <p className="text-lg oe-text-primary leading-relaxed">
                Respiration consciente, rythme, intention, mouvement, silence, relation, beauté et transmission. Chaque pratique
                active ces huit clés pour composer une expérience sur mesure.
              </p>
              <p className="text-sm oe-text-secondary leading-relaxed">
                Les Accordeurs recommandent de noter ton état avant et après chaque rituel afin d’observer la progression sur
                huit séances.
              </p>
            </div>
          </div>
        </section>

        <section className="section-wrapper space-y-12">
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <p className="oe-accent-soft text-xs uppercase tracking-[0.4em]">Catalogue des rituels</p>
            <h2 className="text-3xl oe-text-primary md:text-4xl">Choisis la vibration qui t’appelle</h2>
            <p className="text-lg oe-text-secondary leading-relaxed">
              Huit expériences phares, détaillées pas à pas, pour voyager du corps instinctif au champ cosmique. Chaque rituel
              peut être vécu seul, en duo ou en cercle guidé.
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            {rituals.map((ritual, index) => (
              <article
                key={ritual.title}
                className="flex h-full flex-col gap-6 rounded-[2rem] border border-[var(--oe-pill-border)] bg-[linear-gradient(135deg,rgba(255,255,255,0.05),transparent)] p-8 shadow-xl backdrop-blur"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="oe-pill text-[0.65rem] tracking-[0.5em]">{ritual.octave}</span>
                    <h3 className="mt-4 text-2xl oe-text-primary">{ritual.title}</h3>
                  </div>
                  <span className="oe-pill px-4 py-2 text-[0.65rem] tracking-[0.4em]">{ritual.duration}</span>
                </div>
                <p className="text-sm oe-accent-soft uppercase tracking-[0.35em]">{ritual.ambiance}</p>
                <p className="text-base oe-text-secondary leading-relaxed">{ritual.description}</p>
                <div className="glass-panel space-y-3">
                  <p className="text-sm uppercase tracking-[0.35em] oe-accent-soft">Déroulé</p>
                  <ul className="space-y-3 text-sm oe-text-secondary leading-relaxed">
                    {ritual.steps.map((step) => (
                      <li key={step} className="flex items-start gap-3">
                        <span
                          className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full"
                          style={{ backgroundColor: "var(--oe-brand)" }}
                        />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="text-sm oe-accent-soft leading-relaxed">Intention : {ritual.intention}</p>
                <a href="mailto:contact@elevation-octale.org" className="oe-btn-ghost self-start">
                  Réserver ce rituel
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrapper space-y-12">
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <p className="oe-accent-soft text-xs uppercase tracking-[0.4em]">Après la séance</p>
            <h2 className="text-3xl oe-text-primary md:text-4xl">Intégrer la vibration dans ton quotidien</h2>
            <p className="text-lg oe-text-secondary leading-relaxed">
              L’impact d’un rituel octal se déploie sur plusieurs jours. Voici la trame d’intégration proposée par les
              Accordeurs pour prolonger la fréquence choisie.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {integration.map((item, index) => (
              <div
                key={item.title}
                className="glass-panel animate-float-slow [animation-delay:calc(var(--index,0)*0.9s)]"
                style={{
                  // @ts-expect-error css var typing
                  "--index": index,
                }}
              >
                <p className="text-sm uppercase tracking-[0.35em] oe-accent-soft">{item.title}</p>
                <p className="mt-3 text-sm oe-text-secondary leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section-wrapper text-center space-y-6">
          <h2 className="text-3xl oe-text-primary md:text-4xl">Envie de composer ton propre rituel ?</h2>
          <p className="mx-auto max-w-2xl text-lg oe-text-secondary leading-relaxed">
            Les Accordeurs créent des protocoles sur mesure pour les individus, les couples et les organisations. Partage ta
            demande et recevons ensemble la mélodie adaptée.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="mailto:contact@elevation-octale.org" className="oe-btn-primary px-8">
              Contacter un Accordeur
            </a>
            <Link href="/octaves" className="oe-btn-ghost px-8">
              Revoir les octaves de l’être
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
