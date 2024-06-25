import Card from "@/layouts/Card";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { FaBed, FaBrain, FaHeart, FaLeaf, FaMusic, FaSpa, FaSun, FaTree } from "react-icons/fa";

const musicCategories = [
  {
    title: "HEALING_HARMONIES_TITLE",
    description:
      "HEALING_HARMONIES_DESCRIPTION",
    icon: <FaHeart size={24} />,
    image: "/images/healing_harmonies.png",
    tracks: [
      { name: "Gentle Waves", link: "#" },
      { name: "Healing Touch", link: "#" },
    ],
  },
  {
    title: "MEDITATIVE_MELODIES_TITLE",
    description: "MEDITATIVE_MELODIES_DESCRIPTION",
    icon: <FaSpa size={24} />,
    image: "/images/meditative_melodies.png",
    tracks: [
      { name: "Zen Garden", link: "#" },
      { name: "Inner Peace", link: "#" },
    ],
  },
  {
    title: "CHAKRA_BALANCING_TUNES_TITLE",
    description: "CHAKRA_BALANCING_TUNES_DESCRIPTION",
    icon: <FaLeaf size={24} />,
    image: "/images/chakra_balancing.png",
    tracks: [
      { name: "Root Awakening", link: "#" },
      { name: "Heart Harmony", link: "#" },
    ],
  },
  {
    title: "ENERGY_ELEVATION_TITLE",
    description: "ENERGY_ELEVATION_DESCRIPTION",
    icon: <FaSun size={24} />,
    image: "/images/energy_elevation.png",
    tracks: [
      { name: "Morning Sunshine", link: "#" },
      { name: "Joyful Awakening", link: "#" },
    ],
  },
  {
    title: "SLEEP_SERENITY_TITLE",
    description: "SLEEP_SERENITY_DESCRIPTION",
    icon: <FaBed size={24} />,
    image: "/images/sleep_serenity.png",
    tracks: [
      { name: "Dream Weaver", link: "#" },
      { name: "Moonlight Sonata", link: "#" },
    ],
  },
  {
    title: "FOCUS_FREQUENCIES_TITLE",
    description: "FOCUS_FREQUENCIES_DESCRIPTION",
    icon: <FaBrain size={24} />,
    image: "/images/focus_frequencies.png",
    tracks: [
      { name: "Study Flow", link: "#" },
      { name: "Creative Focus", link: "#" },
    ],
  },
  {
    title: "NATURES_SYMPHONY_TITLE",
    description: "NATURES_SYMPHONY_DESCRIPTION",
    icon: <FaTree size={24} />,
    image: "/images/natures_symphony.png",
    tracks: [
      { name: "Forest Whisper", link: "#" },
      { name: "Ocean Embrace", link: "#" },
    ],
  },
  {
    title: "MINDFUL_MOMENTS_TITLE",
    description: "MINDFUL_MOMENTS_DESCRIPTION",
    icon: <FaMusic size={24} />,
    image: "/images/mindful_moments.png",
    tracks: [
      { name: "Breath of Life", link: "#" },
      { name: "Peaceful Pause", link: "#" },
    ],
  },
];

export default function MusicList() {
  const t = useTranslations("MUSIC_LIST")

  return (
    <section className="px-4 py-16 relative min-h-screen flex flex-col justify-center items-center z-10 mx-4">
        <div className="absolute left-0 right-0 top-0 bottom-0 bg-customGradient opacity-55 rounded-lg -z-10"></div>

        <h2 className="text-4xl font-extrabold mb-8 text-primary-500 text-center">
          {t("TITLE")}
        </h2>

        <main className="w-full max-w-6xl">
          {musicCategories.map((category, index) => (
            <Card key={index} animate={false} customClassContainer={"mb-12"}>
              <div className="flex items-center mb-4 text-tertiary-600">
                {category.icon}
                <h2 className="text-3xl  ml-2">{t(category.title)}</h2>
              </div>
              <p className="text-base text-primary-600 mb-4">
                {t(category.description)}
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
      </section>
  );
}