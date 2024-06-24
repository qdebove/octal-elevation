import HomeImage from "@/components/HomeImage";
import MainContainer from "@/components/MainContainer";
import Card from "@/layouts/Card";
import { useTranslations } from "next-intl";
import Image from "next/image";
import {
  FaBed,
  FaBrain,
  FaHeart,
  FaLeaf,
  FaMusic,
  FaSpa,
  FaSun,
  FaTree,
} from "react-icons/fa";

const musicCategories = [
  {
    title: "Healing Harmonies",
    description:
      "Soothing melodies designed to facilitate healing and relaxation.",
    icon: <FaHeart size={24} />,
    image: "/images/healing_harmonies.png",
    tracks: [
      { name: "Gentle Waves", link: "#" },
      { name: "Healing Touch", link: "#" },
    ],
  },
  {
    title: "Meditative Melodies",
    description: "Deep, reflective tracks to enhance your meditation practice.",
    icon: <FaSpa size={24} />,
    image: "/images/meditative_melodies.png",
    tracks: [
      { name: "Zen Garden", link: "#" },
      { name: "Inner Peace", link: "#" },
    ],
  },
  {
    title: "Chakra Balancing Tunes",
    description: "Music tailored to balance and align your chakras.",
    icon: <FaLeaf size={24} />,
    image: "/images/chakra_balancing.png",
    tracks: [
      { name: "Root Awakening", link: "#" },
      { name: "Heart Harmony", link: "#" },
    ],
  },
  {
    title: "Energy Elevation",
    description: "Vibrant, uplifting music to boost your energy levels.",
    icon: <FaSun size={24} />,
    image: "/images/energy_elevation.png",
    tracks: [
      { name: "Morning Sunshine", link: "#" },
      { name: "Joyful Awakening", link: "#" },
    ],
  },
  {
    title: "Sleep Serenity",
    description: "Tracks designed to guide you into a restful sleep.",
    icon: <FaBed size={24} />,
    image: "/images/sleep_serenity.png",
    tracks: [
      { name: "Dream Weaver", link: "#" },
      { name: "Moonlight Sonata", link: "#" },
    ],
  },
  {
    title: "Focus Frequencies",
    description: "Music to enhance concentration and productivity.",
    icon: <FaBrain size={24} />,
    image: "/images/focus_frequencies.png",
    tracks: [
      { name: "Study Flow", link: "#" },
      { name: "Creative Focus", link: "#" },
    ],
  },
  {
    title: "Nature's Symphony",
    description: "Immersive nature sounds blended with gentle music.",
    icon: <FaTree size={24} />,
    image: "/images/natures_symphony.png",
    tracks: [
      { name: "Forest Whisper", link: "#" },
      { name: "Ocean Embrace", link: "#" },
    ],
  },
  {
    title: "Mindful Moments",
    description: "Short tracks perfect for quick mindfulness breaks.",
    icon: <FaMusic size={24} />,
    image: "/images/mindful_moments.png",
    tracks: [
      { name: "Breath of Life", link: "#" },
      { name: "Peaceful Pause", link: "#" },
    ],
  },
];

const ProductsPage = () => {
  const t = useTranslations("MUSICS");
  return (
    <MainContainer
      backgroundImage="musics_background.png"
      pageTitle="Octal Music"
    >
      <HomeImage
        title={t("TITLE")}
        description={t("DESCRIPTION")}
        exploreMore={t("EXPLORE_MORE")}
      />

      <section className="px-4 py-16 relative min-h-screen flex flex-col justify-center items-center">
        <div className="absolute left-0 right-0 top-0 bottom-0 bg-customGradient opacity-75 rounded-lg -z-10"></div>

        <h2 className="text-4xl font-extrabold mb-8 text-primary-500 text-center">
          {t("MUSICS_TITLE")}
        </h2>

        <main className="w-full max-w-6xl">
          {musicCategories.map((category, index) => (
            <Card key={index} animate={false} customClassContainer={"mb-12"}>
              <div className="flex items-center mb-4 text-tertiary-600">
                {category.icon}
                <h2 className="text-3xl  ml-2">{category.title}</h2>
              </div>
              <p className="text-base text-primary-600 mb-4">
                {category.description}
              </p>
              <div className="mb-4 animate-reverse_heartbeat">
                <Image
                  src={category.image}
                  alt={category.title}
                  className="w-full h-48 object-cover rounded-lg shadow-sm"
                  width={400}
                  height={200}
                />
              </div>
              <ul>
                {category.tracks.map((track, trackIndex) => (
                  <li key={trackIndex} className="mb-2">
                    <a
                      href={track.link}
                      className="text-secondary-600 hover:text-secondary-800 transition-colors italic"
                    >
                      {track.name}
                    </a>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </main>
        <section className="px-4 py-16 relative min-h-screen flex flex-col justify-center items-center bg-white rounded-lg shadow-lg mt-16">
          <h2 className="text-4xl font-extrabold mb-8 text-primary-500 text-center">
            Create Your Custom Music
          </h2>
          <p className="text-base text-primary-600 mb-8 text-center max-w-4xl">
            Personalize your music experience by providing your personal traits
            and preferences. Our unique algorithm considers holistic beliefs
            such as your astrological sign, chakras, and personal energy fields
            to create a soundtrack tailored just for you. This service includes
            a consultation and a custom-composed track.
          </p>
          <div className="flex justify-center items-center">
            <div className="text-center bg-secondary-50 p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold mb-4 text-secondary-600">
                Consultation
              </h3>
              <p className="text-base text-secondary-600 mb-4">
                Share your personal traits, preferences, and holistic elements.
              </p>
              <h3 className="text-2xl font-semibold mb-4 text-secondary-600">
                Custom Composition
              </h3>
              <p className="text-base text-secondary-600 mb-4">
                Receive a unique music track created to enhance your personal
                well-being.
              </p>
              <h3 className="text-2xl font-semibold mb-4 text-secondary-600">
                Estimated Cost
              </h3>
              <p className="text-base text-secondary-600 mb-4">
                $150 per custom track
              </p>
              <a
                href="#"
                className="text-primary-500 hover:text-primary-700 transition-colors italic"
              >
                Learn More & Schedule Your Session
              </a>
            </div>
          </div>
        </section>
      </section>
    </MainContainer>
  );
};

export default ProductsPage;

export async function getStaticProps(context: { locale: string }) {
  return {
    props: {
      messages: (await import(`../../../messages/${context.locale}.json`))
        .default,
    },
  };
}

/*
<MainContainer backgroundImage="musics_background.png" pageTitle="Octal Music">

      <HomeImage title={t('TITLE')} description={t('DESCRIPTION')} exploreMore={t('EXPLORE_MORE')}/>


      <section className="px-4 py-16 relative min-h-screen flex flex-col justify-center items-center">
        <div className="absolute left-0 right-0 top-0 bottom-0 bg-customGradient opacity-75 rounded-lg -z-10"></div>
       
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
*/
