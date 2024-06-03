import About from "@/components/About";
import HomeImage from "@/components/HomeImage";
import Head from "next/head";

const Home = () => {
  return (
    <div className="bg-defaultBackground text-text">
      <Head>
        <title>Octal Elevation - Music Creation for Holistic Healing</title>
      </Head>

      <main className="mx-auto md:px-0">
        <HomeImage />
        <About />

        <section id="how-it-works" className="py-20 bg-secondBackground">
          <h2 className="text-3xl font-cormorant text-title text-center">
            How It Works
          </h2>

          <img src="/images/therapeutic_benefits.png" />

          <p className="text-lg text-subTitle mt-4 text-center">
            Our music leverages the therapeutic benefits of specific sound
            frequencies and harmonics that align with the natural rhythms of the
            human body. By tuning into these frequencies, you can enhance your
            meditation, improve focus, and achieve a deeper state of relaxation.
          </p>
          <p className="text-lg text-subTitle mt-4 text-center">
            Each track is carefully crafted to facilitate a particular aspect of
            holistic well-being, whether it's stress relief, emotional healing,
            or spiritual growth.
          </p>
        </section>

        <section id="benefits" className="py-20">
          <h2 className="text-3xl font-cormorant text-title text-center">
            Benefits
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 bg-background rounded-lg shadow-lg">
              <h3 className="text-2xl font-cormorant text-title">
                Enhanced Meditation
              </h3>
              <p className="text-lg text-subTitle mt-2">
                Our music helps deepen your meditation practice, allowing for
                more profound introspection and tranquility.
              </p>
            </div>
            <div className="p-6 bg-background rounded-lg shadow-lg">
              <h3 className="text-2xl font-cormorant text-title">
                Stress Relief
              </h3>
              <p className="text-lg text-subTitle mt-2">
                Experience significant reduction in stress levels as the
                harmonics and frequencies work to calm your mind and body.
              </p>
            </div>
            <div className="p-6 bg-background rounded-lg shadow-lg">
              <h3 className="text-2xl font-cormorant text-title">
                Emotional Healing
              </h3>
              <p className="text-lg text-subTitle mt-2">
                Our therapeutic music is designed to support emotional healing,
                helping you process and release emotional blockages.
              </p>
            </div>
            <div className="p-6 bg-background rounded-lg shadow-lg">
              <h3 className="text-2xl font-cormorant text-title">
                Spiritual Growth
              </h3>
              <p className="text-lg text-subTitle mt-2">
                Elevate your spiritual journey with music that fosters a deeper
                connection to your inner self and the universe.
              </p>
            </div>
          </div>
        </section>

        <section id="testimonials" className="py-20 bg-secondBackground">
          <h2 className="text-3xl font-cormorant text-title text-center">
            Testimonials
          </h2>
          <div className="mt-8 space-y-8">
            <div className="p-6 bg-background rounded-lg shadow-lg">
              <p className="text-lg text-subTitle">
                "Octal Elevation has transformed my meditation practice. The
                music is incredibly soothing and helps me reach a deeper state
                of relaxation." - Sarah M.
              </p>
            </div>
            <div className="p-6 bg-background rounded-lg shadow-lg">
              <p className="text-lg text-subTitle">
                "I've experienced significant stress relief since I started
                using Octal Elevation's music. It's a game-changer for my daily
                routine." - John D.
              </p>
            </div>
            <div className="p-6 bg-background rounded-lg shadow-lg">
              <p className="text-lg text-subTitle">
                "The emotional healing tracks have helped me process and release
                past traumas. I feel more at peace and balanced." - Emma R.
              </p>
            </div>
          </div>
        </section>

        <section id="get-started" className="py-20">
          <h2 className="text-3xl font-cormorant text-title text-center">
            Get Started
          </h2>
          <p className="text-lg text-subTitle mt-4 text-center">
            Ready to elevate your holistic practices with the power of Octal
            Elevation? Start your journey today by exploring our curated music
            collections tailored for meditation, healing, and overall
            well-being.
          </p>
          <div className="mt-8 flex justify-center">
            <button className="px-6 py-2 bg-button text-background font-bold rounded hover:bg-buttonHover">
              Start Your Journey
            </button>
          </div>
        </section>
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
