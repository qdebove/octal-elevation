import React from 'react';
import Footer from './Footer';
import Header from "./Header";

interface LayoutProps {
  children: React.ReactNode;
}

const GlobalLayout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <>
      <Header/>
      {children}
      <Footer/>
    </>
  );
};

export default GlobalLayout;