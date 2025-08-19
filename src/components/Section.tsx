import React from 'react';

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  bgColor: string;
  pb?: string;
}

const Section: React.FC<SectionProps> = ({ id, title, children, bgColor, pb }) => {
  return (
    <section id={id} className={`py-20 ${bgColor} ${pb || ''}`}>
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8 text-luminaBlue">{title}</h2>
        {children}
      </div>
    </section>
  );
};

export default Section;
