import DiscoverMore from "@/components/DiscoverMore";
import DualityScienceReligion from "@/components/DualityScienceReligion";
import HomeImage from "@/components/HomeImage";
import Main from "@/components/Main";
import Review from "@/components/Review";

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <HomeImage />
      <Main />
      <DiscoverMore />
      <DualityScienceReligion />
      <Review />
    </div>
  );
}

export default Home;
