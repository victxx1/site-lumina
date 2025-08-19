import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-luminaBlue text-white py-8">
      <div className="container mx-auto text-center">
        <p>&copy; {new Date().getFullYear()} Lumina AI. Todos os direitos reservados.</p>
        <p className="mt-2">Construindo um futuro otimizado, automático e autônomo.</p>
      </div>
    </footer>
  );
};

export default Footer;
