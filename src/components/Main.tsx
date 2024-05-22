import DividerWithArrows from "./DividerWithArrows";

const Main: React.FC = () => {
  return (
    <main className="container mx-auto px-4 py-16 flex md:flex-row flex-col">
      <div className="flex flex-col items-center">
        <h2 className="text-2xl font-bold mb-4 text-title">
          Holistic Education
        </h2>
        <p className="text-text mb-4 font-medium text-justify">
          Dive into the symphony of Octal Elevation, where music harmonizes with
          holistic healing to create a sanctuary for mind, body, and spirit.
          Rooted in the sacred number 8, our program interweaves ancient wisdom
          with modern science. Explore the 8 levels of consciousness, resonate
          with the Earth's 8 Hertz vibration, and embrace the transformative
          power of oxygen's atomic essence. Embark on a journey through the
          Noble Eightfold Path, and experience rebirth in the spiritual rhythm
          of life. Unveil a balanced, enriched existence with our holistic
          education.
        </p>
      </div>
      <DividerWithArrows />
      <div className="flex flex-col items-center">
        <h2 className="text-2xl font-bold mb-4 text-title">
          Personalized Guidance
        </h2>
        <p className="text-text mb-4 font-medium text-justify">
          At Octal Elevation, your path to holistic wellness is uniquely yours.
          Our personalized guidance is a bespoke melody, attuned to your
          individual journey. Traverse the 8 circuits of consciousness, from the
          primal beat of biological survival to the ethereal notes of
          psycho-atomic enlightenment. Each session is a tailored symphony,
          blending customized music, meditative practices, and one-on-one
          support. Align with the universal harmony of 8, unlocking your highest
          potential and achieving profound transformation. Let us be your guide
          in this extraordinary voyage of self-discovery.
        </p>
      </div>
    </main>
  );
};

export default Main;
