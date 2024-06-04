import About from "@/components/About";
import Benefits from "@/components/Benefits";
import GetStarted from "@/components/GetStarted";
import HomeImage from "@/components/HomeImage";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import Head from "next/head";

const Home: React.FC = () => {
  return (
    <div className="bg-defaultBackground text-text">
      <Head>
        <title>Octal Elevation - Music Creation for Holistic Healing</title>
      </Head>

      <main className="mx-auto md:px-0">
        <HomeImage />
        <About />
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
