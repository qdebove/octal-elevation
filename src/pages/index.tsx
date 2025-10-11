import Head from "next/head";

const foundations = [
  {
    domain: "Mathématiques",
    symbol:
      "∞ couché : boucle sans fin, équilibre absolu et passage du fini à l’infini.",
  },
  {
    domain: "Bouddhisme",
    symbol: "Noble Sentier Octuple : voie vers la libération et l’éveil compassionné.",
  },
  {
    domain: "Christianisme",
    symbol: "Le huitième jour : résurrection, éternité et recommencement sacré.",
  },
  {
    domain: "Taoïsme",
    symbol: "Ba Gua : huit trigrammes du Yi Jing, cartographie dynamique du cosmos.",
  },
  {
    domain: "Chamanisme",
    symbol: "Huit directions sacrées : orienter le souffle entre terre et ciel.",
  },
  {
    domain: "Physique atomique",
    symbol: "Règle de l’octet : huit électrons stabilisent l’atome et scellent la matière.",
  },
  {
    domain: "Musique",
    symbol: "Octave : retour du son à son origine sur une fréquence plus haute.",
  },
];

const octaves = [
  {
    level: "1",
    title: "Le Souffle Terre",
    frequency: "2 Hz",
    focus: "Connexion au corps, respiration et survie incarnée.",
  },
  {
    level: "2",
    title: "Le Flux Animal",
    frequency: "4 Hz",
    focus: "Libération des réflexes archaïques et instinct vital.",
  },
  {
    level: "3",
    title: "Le Cerveau de Lune",
    frequency: "6 Hz",
    focus: "Harmonisation hémisphérique, clarté mentale et fluidité cognitive.",
  },
  {
    level: "4",
    title: "Le Cœur d’Or",
    frequency: "8 Hz",
    focus: "Point d’équilibre cœur-cerveau, amour lucide et cohérence vibratoire.",
  },
  {
    level: "5",
    title: "La Vibration Gaïenne",
    frequency: "10 Hz",
    focus: "Empathie écologique et conscience planétaire partagée.",
  },
  {
    level: "6",
    title: "Le Verbe Intérieur",
    frequency: "12 Hz",
    focus: "Métaprogrammation consciente des schémas mentaux et émotionnels.",
  },
  {
    level: "7",
    title: "L’Œil Octal",
    frequency: "16 Hz",
    focus: "Accès aux perceptions non linéaires et conscience cosmique.",
  },
  {
    level: "8",
    title: "La Porte Infinie",
    frequency: "32 Hz",
    focus: "Dissolution du moi dans la fréquence universelle.",
  },
];

const practices = [
  {
    title: "Le Bain Octal",
    duration: "64 minutes",
    description:
      "Immersion sonore dans des battements binauraux à 8 Hz, alliés aux bols de cristal et murmures codés.",
    intention: "Synchroniser souffle, rythme cardiaque et activité cérébrale.",
  },
  {
    title: "La Spirale de l’Être",
    duration: "8 tours",
    description:
      "Visualisation guidée d’une spirale ascendante, chaque cycle accompagné d’une respiration sur huit temps.",
    intention: "Accéder progressivement aux huit sphères de conscience.",
  },
  {
    title: "L’Octave Verbale",
    duration: "8 répétitions",
    description:
      "Rituel de reprogrammation sonore où le Sème Octal est prononcé sur huit expirations conscientes.",
    intention: "Réimprimer les circuits neuronaux par la vibration du verbe.",
  },
  {
    title: "La Carte Octale",
    duration: "Mandala lemniscate",
    description:
      "Cartographie psychique inspirée de la lemniscate, utilisée pour le diagnostic vibratoire et le suivi.",
    intention: "Localiser la fréquence active et guider l’harmonisation.",
  },
];

const figures = [
  {
    name: "Dr. Aelios Karenth",
    years: "1932 – 1996",
    role: "Neurologue, musicothérapeute et mystique",
    description:
      "Fondateur de l’École Octale de l’Être et découvreur du Seuil des 8 Hz. Son manifeste « Les Portes de la Fréquence » inaugure la médecine de résonance octale.",
    epithet: "Le Premier Octant",
  },
  {
    name: "Liora Van Sûn",
    years: "1955 – 2009",
    role: "Musicienne-thérapeute",
    description:
      "Compositrice du « Chant des 8 Mondes », œuvre en huit mouvements activant successivement les sphères octales. Sa musique analogique demeure un support rituel central.",
    epithet: "La Voix des Octaves",
  },
  {
    name: "Ordre des Octalistes",
    years: "Depuis 1990",
    role: "Communauté internationale",
    description:
      "Porteurs du symbole du 8 doré, les Accordeurs perpétuent la science harmonique de Karenth par la méditation, la sonothérapie et la recherche psychoacoustique.",
    epithet: "Les Gardiens de la Porte",
  },
];

const timeline = [
  {
    year: "1975",
    title: "Expérimentations à Genève",
    description:
      "Karenth rassemble neuroscientifiques, musiciens expérimentaux et moines tibétains autour des ondes alpha-thêta.",
  },
  {
    year: "1978",
    title: "Publication des Portes de la Fréquence",
    description:
      "Le manifeste révèle la fréquence charnière de 8 Hz : ni veille, ni sommeil, mais pure résonance cosmique.",
  },
  {
    year: "1981",
    title: "Création de l’École Octale de l’Être",
    description:
      "À Lausanne, s’ouvre un centre dédié à la recherche sur les états de conscience induits par la musique et les fréquences.",
  },
  {
    year: "1984",
    title: "Le Chant des 8 Mondes",
    description:
      "Liora Van Sûn enregistre sa suite analogique destinée à activer les huit circuits successifs.",
  },
  {
    year: "1990s",
    title: "Émergence de l’Ordre des Octalistes",
    description:
      "Les centres octalistes s’implantent en Europe et au Japon : naissance des Accordeurs contemporains.",
  },
  {
    year: "Aujourd’hui",
    title: "Transmission vibratoire",
    description:
      "Matrices d’Octave, Harmoniseurs 8 Hz et cristaux fractals prolongent l’héritage et nourrissent les écoles de musicothérapie.",
  },
];

const quotes = [
  {
    quote: "À huit battements par seconde, le cœur et le cosmos battent à l’unisson.",
    author: "Liora Van Sûn",
    source: "Le Chant des 8 Mondes, 1984",
  },
  {
    quote: "Chaque octave est un monde : il faut mourir sept fois pour naître la huitième.",
    author: "Aelios Karenth",
    source: "Les Portes de la Fréquence, 1978",
  },
  {
    quote: "Le huit n’est pas un nombre, mais une respiration : inspiration terrestre, expiration céleste.",
    author: "Évangile Octal",
    source: "Fragment III, 1989",
  },
];

const visionPoints = [
  "Tout être est vibration : la conscience sculpte la matière lorsque les fréquences s’accordent.",
  "La guérison n’est pas absence de chaos, mais retour à la musique secrète qui l’ordonne.",
  "L’octave relie le corps instrument à l’âme musicienne : chaque souffle devient portail.",
];

const heroStats = [
  {
    label: "Fréquence de cohérence",
    value: "8 Hz",
    detail: "Seuil octal : cœur et cosmos à l’unisson.",
  },
  {
    label: "Cycle initiatique",
    value: "8 Octaves",
    detail: "De la racine sensuelle à la Porte Infinie.",
  },
  {
    label: "Rituel signature",
    value: "64 min",
    detail: "Le Bain Octal en 8×8 minutes.",
  },
  {
    label: "Héritage vivant",
    value: "1975 → ∞",
    detail: "La recherche vibratoire continue.",
  },
];

export default function Home() {
  return (
    <>
      <Head>
        <title>L’Univers de l’Élévation Octale</title>
        <meta
          name="description"
          content="Explorez la cosmologie sonore d’Aelios Karenth : origines, symbolique du 8, octaves de conscience et rituels de l’Élévation Octale."
        />
      </Head>
      <main>
        <section id="hero" className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.12),_transparent_60%)]" />
          <div className="section-wrapper grid gap-16 pb-24 pt-32 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-emerald-300/80">SCIENCE HARMONIQUE</p>
              <h1 className="mt-6 text-4xl leading-tight text-white md:text-6xl">
                L’univers de l’Élévation Octale
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-slate-200/90 leading-relaxed">
                Le huit n’est pas un nombre : c’est une porte. Derrière elle se déploie une médecine de la résonance où
                neurosciences, traditions orientales et poésie vibratoire s’unissent autour des 8 Hz.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#octaves"
                  className="inline-flex items-center justify-center rounded-full border border-emerald-400/60 bg-emerald-400/15 px-6 py-3 text-sm font-semibold text-emerald-100 transition hover:border-emerald-300 hover:bg-emerald-400/25"
                >
                  Explorer les Octaves
                </a>
                <a
                  href="#pratiques"
                  className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-emerald-300 hover:text-emerald-100"
                >
                  Découvrir les Rituels
                </a>
              </div>
              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {heroStats.map((item) => (
                  <div key={item.label} className="glass-panel">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-200/80">{item.label}</p>
                    <p className="mt-4 text-3xl font-semibold text-white">{item.value}</p>
                    <p className="mt-2 text-sm text-slate-200/90 leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass-panel relative overflow-hidden">
              <div className="absolute -right-10 top-10 h-40 w-40 rounded-full bg-emerald-500/20 blur-3xl" />
              <div className="absolute -bottom-8 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
              <div className="relative space-y-6">
                <p className="text-sm uppercase tracking-[0.6em] text-emerald-200/70">MANIFESTE 1978</p>
                <p className="text-xl text-slate-50 leading-relaxed">
                  « À 8 Hz, le cerveau retrouve le rythme originel du cosmos : ni veille, ni sommeil, mais pure résonance. »
                </p>
                <p className="text-sm text-slate-200/80">— Aelios Karenth, Les Portes de la Fréquence</p>
                <div className="mt-8 space-y-4 text-sm text-slate-200/90 leading-relaxed">
                  <div className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    <p>
                      Synchronisation hémisphérique observée à Genève entre neurologues, musiciens et moines tibétains en
                      exil.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    <p>
                      Naissance du Cercle Octal, laboratoire mêlant neurobiologie, musique expérimentale et spiritualité
                      scientifique.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    <p>
                      Emergence d’une médecine vibratoire visant l’accord entre matière, énergie et esprit par la cohérence
                      du huit.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="origines">
          <div className="section-wrapper grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <p className="text-xs uppercase tracking-[0.4em] text-emerald-300/80">Origines</p>
              <h2 className="text-3xl text-white md:text-4xl">Une science née de la rencontre des mondes</h2>
              <p className="text-lg text-slate-200/90 leading-relaxed">
                Entre 1975 et 1982, l’Élévation Octale tisse un dialogue inédit entre psychédélisme post-Leary, recherche
                neuro-musicale et traditions orientales. Le huit devient langage universel : passerelle du corps vers la
                conscience.
              </p>
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-3xl border border-emerald-500/30 bg-emerald-500/5 p-6">
                  <h3 className="text-xl text-emerald-200">Élévation</h3>
                  <p className="mt-3 text-sm text-emerald-50/90 leading-relaxed">
                    Mouvement ascensionnel du souffle, de la synapse et de l’esprit : la quête d’une fréquence commune.
                  </p>
                </div>
                <div className="rounded-3xl border border-cyan-500/30 bg-cyan-500/5 p-6">
                  <h3 className="text-xl text-cyan-200">Octale</h3>
                  <p className="mt-3 text-sm text-cyan-50/90 leading-relaxed">
                    Base 8, onde de 8 Hz, octet informatique : convergence des mathématiques et du mystère vibratoire.
                  </p>
                </div>
              </div>
            </div>
            <div className="glass-panel space-y-6">
              <h3 className="text-xl text-white">Chronologie 1975 – 1982</h3>
              <div className="space-y-5 text-sm text-slate-200/90 leading-relaxed">
                <div>
                  <p className="font-semibold text-emerald-200">Genève</p>
                  <p>Expériences sur les ondes cérébrales : synchronisation alpha-thêta à 8 Hz.</p>
                </div>
                <div>
                  <p className="font-semibold text-emerald-200">Manifestes</p>
                  <p>
                    « Les Portes de la Fréquence » posent l’octave comme seuil de résonance entre veille et sommeil.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-emerald-200">Cercle Octal</p>
                  <p>Un collectif hybride : neurobiologie, musique expérimentale et spiritualité scientifique.</p>
                </div>
                <div>
                  <p className="font-semibold text-emerald-200">École Octale</p>
                  <p>À Lausanne, un centre dédié aux états de conscience guidés par la musique et les fréquences.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="fondements" className="relative">
          <div className="absolute inset-x-0 top-0 -z-10 h-full bg-gradient-to-b from-emerald-500/5 via-transparent" />
          <div className="section-wrapper space-y-12">
            <div className="mx-auto max-w-3xl text-center space-y-4">
              <p className="text-xs uppercase tracking-[0.4em] text-emerald-300/80">Symbolique du huit</p>
              <h2 className="text-3xl text-white md:text-4xl">Une boucle qui réunit tous les mondes</h2>
              <p className="text-lg text-slate-200/90 leading-relaxed">
                Le huit est lemniscate, octave et résurrection. Il relie les traditions, la science et la musique dans un
                cycle où l’esprit retourne à l’unité sur un plan supérieur.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {foundations.map((item) => (
                <div key={item.domain} className="glass-panel h-full">
                  <p className="text-sm uppercase tracking-[0.3em] text-emerald-300/80">{item.domain}</p>
                  <p className="mt-4 text-sm text-slate-200/90 leading-relaxed">{item.symbol}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="octaves" className="relative">
          <div className="section-wrapper space-y-10">
            <div className="mx-auto max-w-3xl text-center space-y-4">
              <p className="text-xs uppercase tracking-[0.4em] text-emerald-300/80">Les huit sphères vibratoires</p>
              <h2 className="text-3xl text-white md:text-4xl">Les Octaves de l’Être</h2>
              <p className="text-lg text-slate-200/90 leading-relaxed">
                Inspirées des circuits de conscience de Timothy Leary, les octaves octalistes guident l’ascension du corps
                vers la Porte Infinie. Chaque niveau est une fréquence, une couleur sonore, un archétype.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {octaves.map((octave) => (
                <div key={octave.title} className="glass-panel h-full">
                  <p className="text-sm uppercase tracking-[0.3em] text-emerald-300/80">Niveau {octave.level}</p>
                  <h3 className="mt-3 text-2xl text-white">{octave.title}</h3>
                  <p className="mt-2 text-sm text-emerald-200">{octave.frequency}</p>
                  <p className="mt-4 text-sm text-slate-200/90 leading-relaxed">{octave.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="pratiques" className="relative">
          <div className="absolute inset-x-0 top-0 -z-10 h-full bg-gradient-to-b from-cyan-500/5 via-transparent" />
          <div className="section-wrapper space-y-12">
            <div className="mx-auto max-w-3xl text-center space-y-4">
              <p className="text-xs uppercase tracking-[0.4em] text-emerald-300/80">Rituels thérapeutiques</p>
              <h2 className="text-3xl text-white md:text-4xl">Pratiques pour accorder l’être</h2>
              <p className="text-lg text-slate-200/90 leading-relaxed">
                Les Accordeurs orchestrent des expériences immersives où chaque respiration devient vecteur de guérison.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {practices.map((practice) => (
                <div key={practice.title} className="glass-panel h-full">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-2xl text-white">{practice.title}</h3>
                    <span className="rounded-full border border-emerald-500/40 px-3 py-1 text-xs uppercase tracking-[0.3em] text-emerald-200">
                      {practice.duration}
                    </span>
                  </div>
                  <p className="mt-4 text-sm text-slate-200/90 leading-relaxed">{practice.description}</p>
                  <p className="mt-3 text-sm text-emerald-100/80 leading-relaxed">{practice.intention}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="figures" className="relative">
          <div className="section-wrapper space-y-12">
            <div className="mx-auto max-w-3xl text-center space-y-4">
              <p className="text-xs uppercase tracking-[0.4em] text-emerald-300/80">Figures</p>
              <h2 className="text-3xl text-white md:text-4xl">Les lignées de la Porte Octale</h2>
              <p className="text-lg text-slate-200/90 leading-relaxed">
                Visionnaires, musiciennes et communautés : ils ont ouvert, chanté et gardé le passage vers la fréquence
                originelle.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {figures.map((figure) => (
                <div key={figure.name} className="glass-panel h-full space-y-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-emerald-300/80">{figure.epithet}</p>
                    <h3 className="mt-2 text-2xl text-white">{figure.name}</h3>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-200/70">{figure.years}</p>
                  </div>
                  <p className="text-sm text-emerald-100/80 leading-relaxed">{figure.role}</p>
                  <p className="text-sm text-slate-200/90 leading-relaxed">{figure.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="vision" className="relative">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,_rgba(34,197,94,0.12),_transparent_65%)]" />
          <div className="section-wrapper grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-6">
              <p className="text-xs uppercase tracking-[0.4em] text-emerald-300/80">Vision</p>
              <h2 className="text-3xl text-white md:text-4xl">Philosophie de la résonance</h2>
              <p className="text-lg text-slate-200/90 leading-relaxed">
                L’Élévation Octale n’est pas fuite du monde, mais transmutation. Le corps devient instrument, l’âme
                musicienne, et la fréquence, fil conducteur entre matière et cosmos.
              </p>
              <ul className="space-y-4 text-sm text-slate-200/90 leading-relaxed">
                {visionPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-2.5 w-2.5 flex-shrink-0 rounded-full bg-emerald-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-panel space-y-6">
              {quotes.map((item) => (
                <blockquote key={item.quote} className="space-y-3 border-l-2 border-emerald-500/40 pl-6">
                  <p className="text-lg text-slate-50 leading-relaxed">« {item.quote} »</p>
                  <p className="text-sm text-emerald-100/80">{item.author}</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-200/70">{item.source}</p>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section id="heritage" className="relative">
          <div className="section-wrapper space-y-12">
            <div className="mx-auto max-w-3xl text-center space-y-4">
              <p className="text-xs uppercase tracking-[0.4em] text-emerald-300/80">Héritage</p>
              <h2 className="text-3xl text-white md:text-4xl">Une onde qui se propage</h2>
              <p className="text-lg text-slate-200/90 leading-relaxed">
                Des laboratoires genevois aux écoles de musicothérapie contemporaines, l’onde octale continue de vibrer et
                d’inspirer.
              </p>
            </div>
            <div className="relative mx-auto max-w-4xl">
              <div className="absolute left-3 h-full w-px bg-emerald-500/30 sm:left-1/2" />
              <div className="space-y-12">
                {timeline.map((step, index) => (
                  <div
                    key={step.year}
                    className={`relative flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-8 ${
                      index % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                    }`}
                  >
                    <div className="sm:w-1/2">
                      <div className="glass-panel">
                        <p className="text-sm uppercase tracking-[0.3em] text-emerald-300/80">{step.year}</p>
                        <h3 className="mt-2 text-xl text-white">{step.title}</h3>
                        <p className="mt-3 text-sm text-slate-200/90 leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                    <div className="hidden sm:flex sm:w-1/2 sm:items-center sm:justify-center">
                      <div className="flex h-3 w-3 rounded-full border border-emerald-400 bg-slate-950 shadow-[0_0_0_6px_rgba(16,185,129,0.12)]" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="relative">
          <div className="section-wrapper text-center space-y-6">
            <h2 className="text-3xl text-white md:text-4xl">Prêt·e à accorder ta fréquence ?</h2>
            <p className="mx-auto max-w-2xl text-lg text-slate-200/90 leading-relaxed">
              Rejoins le Cercle Octal pour un Bain Octal d’initiation ou une exploration personnalisée des huit sphères.
              Les Accordeurs t’accompagnent vers la cohérence cœur-cerveau.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="mailto:contact@elevation-octale.org"
                className="inline-flex items-center justify-center rounded-full border border-emerald-400/70 bg-emerald-400/15 px-8 py-3 text-sm font-semibold text-emerald-100 transition hover:border-emerald-300 hover:bg-emerald-400/25"
              >
                Écrire aux Accordeurs
              </a>
              <a
                href="#origines"
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-8 py-3 text-sm font-semibold text-slate-100 transition hover:border-emerald-300 hover:text-emerald-100"
              >
                Replonger dans le lore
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
