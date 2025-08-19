import React from 'react';
import { Link } from 'react-scroll';
import RotatingText from './RotatingText';
import ShapeBlur from './ShapeBlur';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center">
      {/* <div className="absolute inset-0 bg-luminaBlue opacity-80"></div> */}
      <div className="relative z-10 text-luminaBlue p-6 md:p-12">
        <h2 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
          Automatize Seu Futuro com <RotatingText
            texts={["Inteligência Artificial", "Lumina"]}
            rotationInterval={3000}
            staggerDuration={0.05}
            className="inline-block text-luminaBrown"
          />
        </h2>
        <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
          Desenvolvemos agentes de IA sob medida para cada necessidade, automatizando empresas e desenvolvendo um futuro otimizado, automático e autônomo para elas, diminuindo custos e aumentando horas de trabalho e resultados.
        </p>
        <Link
          to="contact"
          spy={true}
          smooth={true}
          offset={-70}
          duration={500}
          className="relative z-10 bg-luminaBrown text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 cursor-pointer"
        >
          <ShapeBlur className="absolute inset-0" variation={0} shapeSize={0.8} roundness={1} borderSize={0.05} circleSize={0.3} circleEdge={0.5} />
          <span className="relative z-10">Descubra Como</span>
        </Link>
      </div>
      <img
        src="/assets/maonosol.png"
        alt="Mão apontando para o sol"
        className="absolute bottom-0 right-0 z-0 h-auto w-auto opacity-50"
      />
    </section>
  );
};

export default Hero;
