import React, { useEffect, useState } from 'react';

const BackgroundSectionWithScrollEffect: React.FC = () => {
  const [opacity, setOpacity] = useState(1);

  const handleScroll = () => {
    const scrollPosition = window.scrollY;
    const newOpacity = Math.max(0.15, 1 - scrollPosition / 300); // Adjust the divisor to control the speed of the opacity change
    setOpacity(newOpacity);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section className="relative h-screen">
      <div
        className="fixed inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/home_background_2.png')",
          opacity: opacity,
        }}
      ></div>
    </section>
  );
};

export default BackgroundSectionWithScrollEffect;
