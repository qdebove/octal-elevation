import Benefits from "@/components/Benefits";
import GetStarted from "@/components/GetStarted";
import HomeImage from "@/components/HomeImage";
import HorizontalDelimiterTrebleClef from "@/components/HorizontalDelimiterTrebleClef";
import HowItWorks from "@/components/HowItWorks";
import MainContainer from "@/components/MainContainer";
import Testimonials from "@/components/Testimonials";
import { useTranslations } from "next-intl";

const Home: React.FC = () => {
  const t = useTranslations();

  return (
    <MainContainer backgroundImage="home_background_2.png" pageTitle={t('HOME.TITLE')}>
      <HomeImage title={t('HOME_IMAGE.TITLE')} description={t('HOME_IMAGE.DESCRIPTION')} exploreMore={t('HOME_IMAGE.EXPLORE_MORE')}/>
      <HorizontalDelimiterTrebleClef/>
      <HowItWorks />
      <HorizontalDelimiterTrebleClef/>
      <Benefits />
      <HorizontalDelimiterTrebleClef/>
      <Testimonials />
      <HorizontalDelimiterTrebleClef/>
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
