import Benefits from "@/components/Benefits";
import GetStarted from "@/components/GetStarted";
import HomeImage from "@/components/HomeImage";
import HowItWorks from "@/components/HowItWorks";
import MainContainer from "@/components/MainContainer";
import Testimonials from "@/components/Testimonials";
import { useTranslations } from "next-intl";

const Home: React.FC = () => {
  const t = useTranslations('HOME');

  return (
    <MainContainer backgroundImage="home_background_2.png" pageTitle={t('TITLE')}>
      <HomeImage />
      <HowItWorks />
      <Benefits />
      <Testimonials />
      <GetStarted />
    </MainContainer>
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
