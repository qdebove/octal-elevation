import HomeImage from "@/components/HomeImage";
import HorizontalDelimiterTrebleClef from "@/components/HorizontalDelimiterTrebleClef";
import MainContainer from "@/components/MainContainer";
import MusicList from "@/components/MusicList";
import { useTranslations } from "next-intl";

const ProductsPage = () => {
  const t = useTranslations("MUSICS");
  return (
    <MainContainer
      backgroundImage="musics_background.png"
      pageTitle="Octal Music">

      <HomeImage
        title={t("TITLE")}
        description={t("DESCRIPTION")}
        exploreMore={t("EXPLORE_MORE")}/>

      <HorizontalDelimiterTrebleClef/>

      <MusicList/>

      <HorizontalDelimiterTrebleClef/>


      <section className="px-4 py-16 relative min-h-screen flex flex-col justify-center items-center bg-white rounded-lg shadow-lg">
          <h2 className="text-4xl font-extrabold mb-8 text-primary-500 text-center">
            Create Your Custom Music
          </h2>
          <p className="text-base text-primary-600 mb-8 text-center max-w-4xl">
            Personalize your music experience by providing your personal traits
            and preferences. Our unique algorithm considers holistic beliefs
            such as your astrological sign, chakras, and personal energy fields
            to create a soundtrack tailored just for you. This service includes
            a consultation and a custom-composed track.
          </p>
          <div className="flex justify-center items-center">
            <div className="text-center bg-secondary-50 p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold mb-4 text-secondary-600">
                Consultation
              </h3>
              <p className="text-base text-secondary-600 mb-4">
                Share your personal traits, preferences, and holistic elements.
              </p>
              <h3 className="text-2xl font-semibold mb-4 text-secondary-600">
                Custom Composition
              </h3>
              <p className="text-base text-secondary-600 mb-4">
                Receive a unique music track created to enhance your personal
                well-being.
              </p>
              <h3 className="text-2xl font-semibold mb-4 text-secondary-600">
                Estimated Cost
              </h3>
              <p className="text-base text-secondary-600 mb-4">
                $150 per custom track
              </p>
              <a
                href="#"
                className="text-primary-500 hover:text-primary-700 transition-colors italic"
              >
                Learn More & Schedule Your Session
              </a>
            </div>
          </div>
        </section>
        <section className="px-4 py-16 relative min-h-screen flex flex-col justify-center items-center bg-secondary-100 rounded-lg shadow-lg mt-16">
          <h2 className="text-4xl font-extrabold mb-8 text-secondary-700 text-center">
            Online Shopping Under Construction
          </h2>
          <p className="text-base text-secondary-600 mb-8 text-center max-w-4xl">
            Our online shopping experience is currently under construction. For music
            requests, please use the form on our <a href="/contact-us" className="text-primary-500 hover:text-primary-700 transition-colors">Contact Us</a> page. Thank you for your patience!
          </p>
        </section>
      
    </MainContainer>
  );
};

export default ProductsPage;

export async function getStaticProps(context: { locale: string }) {
  return {
    props: {
      messages: (await import(`../../../messages/${context.locale}.json`))
        .default,
    },
  };
}

/*
<MainContainer backgroundImage="musics_background.png" pageTitle="Octal Music">

      <HomeImage title={t('TITLE')} description={t('DESCRIPTION')} exploreMore={t('EXPLORE_MORE')}/>


      <section className="px-4 py-16 relative min-h-screen flex flex-col justify-center items-center">
        <div className="absolute left-0 right-0 top-0 bottom-0 bg-customGradient opacity-75 rounded-lg -z-10"></div>
       
        <main>
          {musicCategories.map((category, index) => (
            <section key={index} className="mb-12">
              <h2 className="text-3xl font-cormorant text-title mb-2">{category.title}</h2>
              <p className="text-base text-text mb-4">{category.description}</p>
              <ul>
                {category.tracks.map((track, trackIndex) => (
                  <li key={trackIndex} className="mb-2">
                    <a
                      href={track.link}
                      className="text-button hover:text-buttonHover transition-colors"
                    >
                      {track.name}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </main>
      </section>
    </MainContainer>
*/
