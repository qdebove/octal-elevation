import DiscoverMore from "@/components/DiscoverMore";
import DualityScienceReligion from "@/components/DualityScienceReligion";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Main from "@/components/Main";
import Review from "@/components/Review";

const Home = () => {
  return (
    <div className="min-h-screen bg-defaultBackground flex flex-col">
      <Header />
      <header className="relative bg-gray-200 h-[500px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/home_background.webp" }}
        ></div>
        <div className="relative container mx-auto px-4 py-16 flex justify-center items-center">
          <div className="text-center text-white">
            <div className="text-5xl font-bold mb-4">Holistic Education</div>
            <p className="text-lg mb-8">
              Your tagline or introduction goes here
            </p>
          </div>
        </div>
      </header>
      <Main />
      <DiscoverMore />
      <DualityScienceReligion />
      <Review />
      <Footer />
    </div>
  );
};

export default Home;
