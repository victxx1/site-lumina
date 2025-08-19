import React from 'react';
import Section from './Section';

const About: React.FC = () => {
  return (
    <Section id="about" title="Sobre Nós" bgColor="bg-luminaLightGray">
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-5xl mx-auto">
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="/assets/olhandoparaosol.png"
            alt="Homem olhando para o sol"
            className="w-full h-auto max-w-sm rounded-lg shadow-lg"
          />
        </div>
        <div className="w-full md:w-1/2 text-lg text-gray-700 leading-relaxed">
          <p className="mb-4">
            A Lumina AI nasceu com a missão de desenvolver um futuro otimizado, automático e autônomo para empresas de todos os portes. Acreditamos que a inteligência artificial é a chave para transformar desafios em oportunidades e ineficiências em excelência.
          </p>
          <p className="mb-4">
            Nossa equipe é composta por especialistas dedicados à criação de soluções de IA que não apenas diminuem custos operacionais, mas também aumentam exponencialmente as horas de trabalho efetivo e a qualidade dos resultados, permitindo que sua equipe se concentre no que realmente importa.
          </p>
          <p>
            Com uma abordagem focada em inovação e personalização, a Lumina AI é sua parceira estratégica na jornada rumo à automação e ao crescimento sustentável.
          </p>
        </div>
      </div>
    </Section>
  );
};

export default About;
