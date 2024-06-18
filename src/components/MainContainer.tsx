import Head from "next/head";
import React, { useEffect, useState } from "react";

type MainContainerProps = {
  children?: React.ReactNode;
  backgroundImage: string;
  pageTitle: string;
};

const MAX_OPACITY = 0.8;

export default function MainContainer({children, backgroundImage, pageTitle}: MainContainerProps) {
  const [opacity, setOpacity] = useState(MAX_OPACITY);
  const [animate, setAnimate] = useState(true);

  const handleScroll = () => {
    const scrollPosition = window.scrollY;
    const newOpacity = Math.max(0.3, MAX_OPACITY - scrollPosition / 300);
    setOpacity(newOpacity);
    setAnimate(newOpacity === MAX_OPACITY);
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
          className={`fixed bg-center bg-no-repeat bg-cover inset-0 lg:bg-fixed lg:animate-none animate-moveBackground ${!animate && 'stop-animation'}`}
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