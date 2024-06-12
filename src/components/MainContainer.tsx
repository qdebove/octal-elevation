import Head from "next/head";
import React, { useEffect, useState } from "react";

type MainContainerProps = {
  children?: React.ReactNode;
  backgroundImage: string;
  pageTitle: string;
};

export default function MainContainer({children, backgroundImage, pageTitle}: MainContainerProps) {
  const [opacity, setOpacity] = useState(0.8);

  const handleScroll = () => {
    const scrollPosition = window.scrollY;
    const newOpacity = Math.max(0.3, 0.8 - scrollPosition / 300);
    setOpacity(newOpacity);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
   <>
      <Head>
        <title>{pageTitle}</title>
      </Head>

      <main className="mx-auto md:px-0 overflow-x-hidden">
        <div
          id="background"
          className="fixed bg-center bg-no-repeat bg-cover inset-0 lg:bg-fixed lg:animate-none animate-moveBackground"
          style={{
            opacity: opacity,
            backgroundImage: `url(/images/${backgroundImage})`,
          }}
        ></div>
        {children}
      </main>
   </>
  );
}