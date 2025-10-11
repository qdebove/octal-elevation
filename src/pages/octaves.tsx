import Head from "next/head";
import Link from "next/link";

const octavesDetails = [
  {
    level: 1,
    name: "Souffle Terre",
    frequency: "2 Hz",
    element: "Terre",
    archetype: "Gardien du corps",
    description:
      "Ancrage cellulaire, conscience des os et des muscles, respiration basse qui ouvre le diaphragme. On y libère les peurs primaires et l’on apprivoise l’instinct.",
    practices: [
      "Respiration quadriphasée 2-2-2-2",
      "Auto-massage des fascias sur pulsations lentes",
      "Chants graves sur voyelles ouvertes",
    ],
    mantra: "Je suis l’arc-boutant du vivant.",
  },
  {
    level: 2,
    name: "Flux Animal",
    frequency: "4 Hz",
    element: "Eau",
    archetype: "Navigatrice des sens",
    description:
      "Le système limbique s’assouplit, les émotions circulent sans se figer. Les mouvements serpentinés délient la colonne et transforment les pulsions en danse consciente.",
    practices: [
      "Transe ondulatoire sur tambours chamaniques à 120 bpm",
      "Hydrothérapie sonore dans un bain salé vibrant",
      "Écriture automatique de flux émotionnel",
    ],
    mantra: "Je laisse la vague me sculpter.",
  },
  {
    level: 3,
    name: "Cerveau de Lune",
    frequency: "6 Hz",
    element: "Air",
    archetype: "Alchimiste neuronal",
    description:
      "Harmonisation des hémisphères, activation du corps calleux. Les pensées deviennent des nuées qui s’assemblent en constellations claires et intuitives.",
    practices: [
      "Cohérence cardiaque 6/6 avec lumière bleutée",
      "Lecture des glyphes octaux en vision périphérique",
      "Improvisation au theremin pour réveiller l’écoute subtile",
    ],
    mantra: "Je pense en spirales translucides.",
  },
  {
    level: 4,
    name: "Cœur d’Or",
    frequency: "8 Hz",
    element: "Éther",
    archetype: "Tisseuse de ponts",
    description:
      "La fréquence de cohérence 8 Hz unifie le cortex et le centre cardiaque. Compassion lucide, empathie rayonnante, décision qui embrasse le collectif.",
    practices: [
      "Méditation de gratitude sur bols de cristal en do",
      "Partage verbal en octogone de parole",
      "Biofeedback cardiaque synchronisé sur 8 battements",
    ],
    mantra: "Je respire à l’unisson du monde.",
  },
  {
    level: 5,
    name: "Vibration Gaïenne",
    frequency: "10 Hz",
    element: "Forêt",
    archetype: "Gardienne des biomes",
    description:
      "Connexion planétaire, conscience écologique incarnée. Le corps se fait baromètre des biotopes, l’esprit tisse des réseaux de coopération vivante.",
    practices: [
      "Cercles de chant polyphonique avec capteurs sismiques",
      "Marche octogonale pieds nus sur sols conducteurs",
      "Cartographie sensible des lieux nourriciers",
    ],
    mantra: "Je suis la voix de la Terre qui résonne.",
  },
  {
    level: 6,
    name: "Verbe Intérieur",
    frequency: "12 Hz",
    element: "Son",
    archetype: "Programmatrice du réel",
    description:
      "Langage vibratoire, transmutation des croyances. Chaque mot devient cristal sonore qui réécrit les circuits neuronaux et affectifs.",
    practices: [
      "Déclamation de koans octaux avec harmoniseur vocal",
      "Écriture de scripts d’intention sur métrique 8/8",
      "Chant diphonique aligné sur les harmoniques du cœur",
    ],
    mantra: "Je parle et le monde s’accorde.",
  },
  {
    level: 7,
    name: "Œil Octal",
    frequency: "16 Hz",
    element: "Lumière",
    archetype: "Visionnaire holographique",
    description:
      "Clairvoyance multidimensionnelle, perception des trames énergétiques. Les visions deviennent navigateurs, l’imaginal se condense en outils de guérison.",
    practices: [
      "Observations phosphéniques guidées",
      "Navigation en réalité sonore augmentée",
      "Création de mandalas en lemniscate lumineuse",
    ],
    mantra: "Je vois l’invisible et je l’ancre.",
  },
  {
    level: 8,
    name: "Porte Infinie",
    frequency: "32 Hz",
    element: "Vide vibrant",
    archetype: "Passeuse du Tout",
    description:
      "Dissolution du moi séparé, fusion avec la pulsation cosmique. L’être devient octave ouverte où toutes les voix s’entrelacent.",
    practices: [
      "Repos conscient en chambre anéchoïque",
      "Immersion dans l’océan infrasonore",
      "Rituel d’offrande aux huit directions",
    ],
    mantra: "Je suis le silence qui chante.",
  },
];

const resonanceBridges = [
  {
    title: "Respiration et pulsations",
    description:
      "Chaque octave possède un rythme respiratoire spécifique : 2-2 pour l’ancrage, 4-4 pour l’émotion, 6-6 pour la cognition, 8-8 pour la cohérence. Les Accordeurs utilisent des métronomes lumineux pour ancrer ce tempo intérieur.",
  },
  {
    title: "Palette chromatique",
    description:
      "Du rouge sombre au violet irisé, la progression chromatique accompagne la montée en fréquence. Les salles octales sont éclairées par des halos pastel qui guident inconsciemment l’esprit vers le niveau adéquat.",
  },
  {
    title: "Instrumentarium",
    description:
      "Tambours chamaniques, violes d’amour, synthétiseurs modulaires et voix polyphoniques : chaque octave convoque un instrument clé qui évoque le paysage sonore correspondant.",
  },
  {
    title: "Savoirs associés",
    description:
      "Neurosciences, traditions chamaniques, poésie mystique, design systémique : les huit octaves forment une encyclopédie vivante où sciences et sagesses se répondent.",
  },
];

const integrationPath = [
  {
    title: "Préparer l’ascension",
    steps: [
      "Cartographie vibratoire initiale et mesure des ondes cérébrales",
      "Choix d’un leitmotiv personnel chanté sur huit temps",
      "Ancrage corporel par la marche octogonale",
    ],
  },
  {
    title: "Traverser les paliers",
    steps: [
      "Séances guidées de 64 minutes alternant sons, silences et verbes",
      "Suivi biométrique sur bracelets octaux synchronisés",
      "Journal de résonance écrit à la fin de chaque octave",
    ],
  },
  {
    title: "Intégrer et rayonner",
    steps: [
      "Cérémonie d’accord final entourée du cercle des Accordeurs",
      "Rédaction d’un pacte d’harmonie pour sa communauté",
      "Transmission d’une mélodie personnelle en 8 mesures",
    ],
  },
];

export default function OctavesPage() {
  return (
    <>
      <Head>
        <title>Octaves de l’Être • Cartographie complète</title>
        <meta
          name="description"
          content="Découvrez les huit octaves de l’être : fréquences, archétypes, pratiques et mantras pour traverser le cycle de l’Élévation Octale."
        />
      </Head>
      <main className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(255,214,239,0.2),transparent_55%)]" />
        <section className="section-wrapper grid gap-12 pb-24 pt-32 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <p className="oe-pill">LES OCTAVES DE L’ÊTRE</p>
            <h1 className="text-4xl oe-text-primary md:text-6xl">Huit seuils pour accorder le vivant</h1>
            <p className="text-lg oe-text-secondary leading-relaxed">
              Du Souffle Terre à la Porte Infinie, chaque octave déploie un paysage sensoriel, un archétype et un faisceau de
              pratiques. Ensemble, elles dessinent l’ascension octale : une montée en fréquence qui reste ancrée dans le corps.
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              {resonanceBridges.map((bridge, index) => (
                <div
                  key={bridge.title}
                  className="glass-panel animate-float-slow [animation-delay:calc(var(--index,0)*0.9s)]"
                  style={{
                    // @ts-expect-error custom property typing
                    "--index": index,
                  }}
                >
                  <p className="text-sm uppercase tracking-[0.35em] oe-accent-soft">{bridge.title}</p>
                  <p className="mt-3 text-sm oe-text-secondary leading-relaxed">{bridge.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-panel relative overflow-hidden">
            <div className="absolute -right-14 top-10 h-56 w-56 rounded-full bg-[rgba(111,78,242,0.22)] blur-3xl" />
            <div className="absolute -bottom-16 left-10 h-48 w-48 rounded-full bg-[rgba(52,211,153,0.25)] blur-3xl" />
            <div className="relative space-y-4">
              <p className="text-sm uppercase tracking-[0.4em] oe-accent-soft">Rituel de lecture</p>
              <p className="text-lg oe-text-primary leading-relaxed">
                Prépare un carnet octogonal, inscris ta fréquence de départ et laisse chaque section nourrir ton ascension.
                Les Accordeurs recommandent d’écouter un drone à 8 Hz pendant la lecture pour harmoniser les hemisphères.
              </p>
              <p className="text-sm oe-text-secondary leading-relaxed">
                Astuce : termine chaque octave en chantant le mantra associé sur huit expirations afin de fixer la vibration.
              </p>
            </div>
          </div>
        </section>

        <section className="section-wrapper space-y-12">
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <p className="oe-accent-soft text-xs uppercase tracking-[0.4em]">La spirale ascendante</p>
            <h2 className="text-3xl oe-text-primary md:text-4xl">Guide détaillé des huit octaves</h2>
            <p className="text-lg oe-text-secondary leading-relaxed">
              Explore chaque niveau comme une partition complète : fréquence, élément, pratiques signatures et mantra. Sens-toi
              libre de circuler entre les octaves selon ton état du moment.
            </p>
          </div>
          <div className="space-y-10">
            {octavesDetails.map((octave, index) => (
              <article
                key={octave.level}
                className="grid items-start gap-8 rounded-[2.5rem] border border-[var(--oe-pill-border)] bg-[linear-gradient(135deg,rgba(255,255,255,0.04),transparent)] p-10 shadow-xl backdrop-blur"
              >
                <div className="flex flex-col gap-3">
                  <span className="oe-pill text-[0.65rem] tracking-[0.5em]">Octave {octave.level}</span>
                  <h3 className="text-3xl oe-text-primary">{octave.name}</h3>
                  <p className="text-sm oe-accent-soft uppercase tracking-[0.35em]">
                    {octave.frequency} • {octave.element} • {octave.archetype}
                  </p>
                  <p className="text-base oe-text-secondary leading-relaxed">{octave.description}</p>
                  <p className="text-sm oe-accent-soft">Mantra : {octave.mantra}</p>
                </div>
                <div className="glass-panel space-y-4">
                  <p className="text-sm uppercase tracking-[0.35em] oe-accent-soft">Pratiques phares</p>
                  <ul className="space-y-3 text-sm oe-text-secondary leading-relaxed">
                    {octave.practices.map((practice) => (
                      <li key={practice} className="flex items-start gap-3">
                        <span
                          className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full"
                          style={{ backgroundColor: "var(--oe-brand)" }}
                        />
                        <span>{practice}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div
                  className="glass-panel animate-eight-loop [animation-delay:calc(var(--index,0)*0.8s)]"
                  style={{
                    // @ts-expect-error css var typing
                    "--index": index,
                  }}
                >
                  <p className="text-sm uppercase tracking-[0.35em] oe-accent-soft">Journal d’intégration</p>
                  <p className="text-sm oe-text-secondary leading-relaxed">
                    Note trois sensations dominantes, une couleur ressentie et une personne avec qui partager l’octave.
                    Enregistre ta voix en murmurant le mantra : tu constateras comment elle s’éclaircit au fil du cycle.
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrapper space-y-12">
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <p className="oe-accent-soft text-xs uppercase tracking-[0.4em]">Méthode des Accordeurs</p>
            <h2 className="text-3xl oe-text-primary md:text-4xl">Chemin d’intégration en trois mouvements</h2>
            <p className="text-lg oe-text-secondary leading-relaxed">
              Chaque accompagnement octal suit un mouvement ternaire : préparation, traversée, rayonnement. Voici comment se
              trame ce voyage sur 24 jours.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {integrationPath.map((phase, index) => (
              <div
                key={phase.title}
                className="glass-panel animate-float-slow [animation-delay:calc(var(--index,0)*1s)]"
                style={{
                  // @ts-expect-error css var typing
                  "--index": index,
                }}
              >
                <p className="text-sm uppercase tracking-[0.35em] oe-accent-soft">{phase.title}</p>
                <ul className="mt-4 space-y-3 text-sm oe-text-secondary leading-relaxed">
                  {phase.steps.map((step) => (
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
            ))}
          </div>
        </section>

        <section className="section-wrapper text-center space-y-6">
          <h2 className="text-3xl oe-text-primary md:text-4xl">Prêt·e à gravir les huit octaves ?</h2>
          <p className="mx-auto max-w-2xl text-lg oe-text-secondary leading-relaxed">
            Choisis ton point d’entrée, contacte un Accordeur et laisse-toi guider. Le Cercle octal accompagne chaque étape,
            de l’ancrage terrestre au grand silence vibrant.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="mailto:contact@elevation-octale.org" className="oe-btn-primary px-8">
              Demander une guidance
            </a>
            <Link href="/pratiques" className="oe-btn-ghost px-8">
              Explorer les rituels complémentaires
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
