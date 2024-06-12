import MainContainer from "@/components/MainContainer";

const musicCategories = [
  {
    title: "Healing Harmonies",
    description: "Soothing melodies designed to facilitate healing and relaxation.",
    tracks: [
      { name: "Gentle Waves", link: "#" },
      { name: "Healing Touch", link: "#" }
    ]
  },
  {
    title: "Meditative Melodies",
    description: "Deep, reflective tracks to enhance your meditation practice.",
    tracks: [
      { name: "Zen Garden", link: "#" },
      { name: "Inner Peace", link: "#" }
    ]
  },
  {
    title: "Chakra Balancing Tunes",
    description: "Music tailored to balance and align your chakras.",
    tracks: [
      { name: "Root Awakening", link: "#" },
      { name: "Heart Harmony", link: "#" }
    ]
  },
  {
    title: "Energy Elevation",
    description: "Vibrant, uplifting music to boost your energy levels.",
    tracks: [
      { name: "Morning Sunshine", link: "#" },
      { name: "Joyful Awakening", link: "#" }
    ]
  },
  {
    title: "Sleep Serenity",
    description: "Tracks designed to guide you into a restful sleep.",
    tracks: [
      { name: "Dream Weaver", link: "#" },
      { name: "Moonlight Sonata", link: "#" }
    ]
  },
  {
    title: "Focus Frequencies",
    description: "Music to enhance concentration and productivity.",
    tracks: [
      { name: "Study Flow", link: "#" },
      { name: "Creative Focus", link: "#" }
    ]
  },
  {
    title: "Nature's Symphony",
    description: "Immersive nature sounds blended with gentle music.",
    tracks: [
      { name: "Forest Whisper", link: "#" },
      { name: "Ocean Embrace", link: "#" }
    ]
  },
  {
    title: "Mindful Moments",
    description: "Short tracks perfect for quick mindfulness breaks.",
    tracks: [
      { name: "Breath of Life", link: "#" },
      { name: "Peaceful Pause", link: "#" }
    ]
  }
];

const ProductsPage = () => {
  return (
    <MainContainer backgroundImage="musics_background.png" pageTitle="Octal Music">
      <section className="px-4 py-16 relative min-h-screen flex flex-col justify-center items-center">
      <div className="absolute left-0 right-0 top-0 bottom-0 bg-customGradient opacity-75 rounded-lg -z-10"></div>
        <header className="text-center mb-12">
          <h1 className="text-4xl font-cormorant text-title mb-4">Elevate Your Experience with Octal Music</h1>
          <p className="text-lg text-subTitle">Explore our collection of music designed to enhance holistic health and meditation.</p>
        </header>
        <main>
          {musicCategories.map((category, index) => (
            <section key={index} className="mb-12">
              <h2 className="text-3xl font-cormorant text-title mb-2">{category.title}</h2>
              <p className="text-base text-text mb-4">{category.description}</p>
              <ul>
                {category.tracks.map((track, trackIndex) => (
                  <li key={trackIndex} className="mb-2">
                    <a
                      href={track.link}
                      className="text-button hover:text-buttonHover transition-colors"
                    >
                      {track.name}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </main>
      </section>
    </MainContainer>
  );
};

export default ProductsPage;

export async function getStaticProps(context: { locale: string }) {
  return {
    props: {
      messages: (await import(`../../../messages/${context.locale}.json`)).default,
    },
  };
}
