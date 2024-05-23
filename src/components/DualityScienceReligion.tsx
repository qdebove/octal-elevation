import Link from "next/link";
import React from "react";

const DualityScienceReligion: React.FC = () => {
  return (
    <section className="mx-auto container px-4 p-16">
      <h2 className="text-4xl font-extrabold mb-8 text-title text-center">
        Duality Science - Religion
      </h2>

      <div className="flex flex-col justify-start md:flex-row items-center mb-16">
        <div className="w-1/3 md:max-w-48 mb-4 md:mb-0">
          <img
            src="/images/home-science.png"
            alt="Science"
            className="rounded-lg shadow-md"
          />
        </div>
        <div className="w-full md:w-1/2 md:pl-8 flex flex-col">
          <p className="text-text mb-4 text-justify">
            Science reveals the intricacies of the universe through empirical
            evidence and rigorous experimentation. It uncovers the laws of
            nature, the structure of matter, and the complexities of life. From
            the atomic level to cosmic phenomena, science provides a systematic
            understanding of the physical world.
          </p>
          <Link
            href="/science"
            className="bg-button text-background px-4 py-2 rounded hover:bg-buttonHover self-center md:self-start"
          >
            More Information
          </Link>
        </div>
      </div>

      <div className="flex flex-col justify-end md:flex-row items-center">
        <div className="w-full md:w-1/2 md:pr-8 order-last md:order-first flex flex-col">
          <p className="text-text mb-4 text-justify">
            Religion offers profound insights into the spiritual and moral
            dimensions of human existence. It provides a framework for
            understanding the purpose of life, the nature of the divine, and the
            path to spiritual fulfillment. Through sacred texts, rituals, and
            teachings, religion enriches our understanding of the metaphysical
            world.
          </p>
          <Link
            href="/religion"
            className="bg-button text-background px-4 py-2 rounded hover:bg-buttonHover self-center md:self-end"
          >
            More Information
          </Link>
        </div>
        <div className="w-1/3 md:max-w-48 mb-4 md:mb-0">
          <img
            src="/images/home-religion.png"
            alt="Religion"
            className="rounded-lg shadow-md"
          />
        </div>
      </div>
    </section>
  );
};

export default DualityScienceReligion;
