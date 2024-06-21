import React from 'react';

type CardProps = {
  animate: boolean;
  children: React.ReactNode;
  customClassContainer?: string;
};

export default function Card({animate, children, customClassContainer}: CardProps) {
  return (
    <div
      className={`relative p-6 rounded-lg shadow-lg shadow-tertiary-300 z-10 ${customClassContainer}`}>
      <div className={`absolute left-0 right-0 top-0 bottom-0 bg-customGradient opacity-100 rounded-lg -z-10 ${animate && 'animate-reverse_heartbeat'}`}></div>
      {children}
    </div>
  );
}