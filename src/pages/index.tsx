import Benefits from "@/components/Benefits";
import GetStarted from "@/components/GetStarted";
import HomeImage from "@/components/HomeImage";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import Head from "next/head";
import { useEffect, useState } from "react";

const Home: React.FC = () => {
  const [opacity, setOpacity] = useState(0.8);

  const handleScroll = () => {
    const scrollPosition = window.scrollY;
    const newOpacity = Math.max(0.3, 0.8 - scrollPosition / 300);
    setOpacity(newOpacity);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="bg-defaultBackground text-text">
      <Head>
        <title>Octal Elevation - Music Creation for Holistic Healing</title>
      </Head>

      <main className="mx-auto md:px-0 overflow-x-hidden">
        <div
          id="background"
          className="fixed bg-center bg-no-repeat bg-cover inset-0 lg:bg-fixed lg:animate-none bg-[url('/images/home_background_2.png')] animate-moveBackground"
          style={{
            opacity: opacity,
          }}
        ></div>
        <HomeImage />
        {/* <About /> */}
        <HowItWorks />
        <Benefits />
        <Testimonials />

        <GetStarted />
      </main>
    </div>
  );
};

export default Home;

export async function getStaticProps(context: { locale: string }) {
  return {
    props: {
      messages: (await import(`../../messages/${context.locale}.json`)).default,
    },
  };
}
