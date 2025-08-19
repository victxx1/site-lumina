import React, { useState } from 'react';
import { Link } from 'react-scroll';

interface HeaderProps {
  logoSrc: string;
  logoAlt: string;
}

interface NavLinkProps {
  to: string;
  children: React.ReactNode;
}

const NavLink: React.FC<NavLinkProps> = ({ to, children }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      to={to}
      spy={true}
      smooth={true}
      offset={-70}
      duration={500}
      className="inline-block px-4 py-2 hover:text-luminaBrown transition-colors duration-300 cursor-pointer relative"
      onMouseEnter={() => { console.log('Mouse Enter', to); setIsHovered(true); }}
      onMouseLeave={() => { console.log('Mouse Leave', to); setIsHovered(false); }}
    >
      {children}
      <span
        className="absolute bottom-0 left-0 z-[1] h-0.5 bg-black transition-all duration-300"
        style={{ width: isHovered ? '100%' : '0%' }}
      ></span>
    </Link>
  );
};

const Header: React.FC<HeaderProps> = ({ logoSrc, logoAlt }) => {
  return (
    <header className="bg-luminaLightGray text-luminaBlue p-4 shadow-md fixed w-full z-50">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center">
          <img src={logoSrc} alt={logoAlt} className="h-24" />
        </div>
        <nav>
          <ul className="flex space-x-6">
            <li>
              <div>
                <NavLink to="home">Home</NavLink>
              </div>
            </li>
            <li>
              <div>
                <NavLink to="services">Serviços</NavLink>
              </div>
            </li>
            <li>
              <div>
                <NavLink to="about">Sobre</NavLink>
              </div>
            </li>
            <li>
              <div>
                <NavLink to="contact">Contato</NavLink>
              </div>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
