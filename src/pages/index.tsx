import DividerWithArrows from "@/components/DividerWithArrows";
import Header from "@/components/Header";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-2 flex justify-center items-center">
          <ul className="flex space-x-4 flex-wrap justify-center font-bold text-base">
            <li>
              <a href="#" className="hover:text-gray-700">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-700">
                Religion
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-700">
                Science
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-700">
                Products
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-700">
                Contact-us
              </a>
            </li>
          </ul>
        </div>
      </nav> */}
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
      <main className="container mx-auto px-4 py-16 flex md:flex-row flex-col">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">Holistic Education</h2>
          <p className="text-gray-700 mb-4">
            Dive into the symphony of Octal Elevation, where music harmonizes with holistic healing to create a sanctuary for mind, body, and spirit. Rooted in the sacred number 8, our program interweaves ancient wisdom with modern science. Explore the 8 levels of consciousness, resonate with the Earth's 8 Hertz vibration, and embrace the transformative power of oxygen's atomic essence. Embark on a journey through the Noble Eightfold Path, and experience rebirth in the spiritual rhythm of life. Unveil a balanced, enriched existence with our holistic education.
          </p>
          <p className="text-gray-700">
            Our holistic education program empowers you with the knowledge and tools to harmonize these principles, promoting a balanced and enriched life. Through the integration of music, meditation, and energy healing, we aim to elevate your physical, emotional, and spiritual well-being.
          </p>
        </div>
        <DividerWithArrows />
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">Personalized Guidance</h2>
          <p className="text-gray-700 mb-4">
          At Octal Elevation, your path to holistic wellness is uniquely yours. Our personalized guidance is a bespoke melody, attuned to your individual journey. Traverse the 8 circuits of consciousness, from the primal beat of biological survival to the ethereal notes of psycho-atomic enlightenment. Each session is a tailored symphony, blending customized music, meditative practices, and one-on-one support. Align with the universal harmony of 8, unlocking your highest potential and achieving profound transformation. Let us be your guide in this extraordinary voyage of self-discovery.
          </p>
        </div>
      </main>
    </div>
  );
};

export default Home;
