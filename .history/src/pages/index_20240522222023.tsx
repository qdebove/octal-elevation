import DiscoverMore from "@/components/DiscoverMore";
import DualityScienceReligion from "@/components/DualityScienceReligion";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HomeImage from "@/components/HomeImage";
import Main from "@/components/Main";
import Review from "@/components/Review";

const Home = () => {
  return (
    <div className="min-h-screen bg-defaultBackground flex flex-col">
      <Header />
      <HomeImage />
      <Main />
      <DiscoverMore />
      <DualityScienceReligion />
      <Review />
      <Footer />
    </div>
  );
};

export default Home;
