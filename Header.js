import React, { useState } from 'react';

const Header = ({ activeTab, setActiveTab }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Accueil' },
    { id: 'photos', label: 'Photos' },
    { id: 'honeymoon', label: 'Voyage de Noces' },
  ];
  
  const NavLink = ({ id, label }) => (
    React.createElement('button', {
      onClick: () => {
        setActiveTab(id);
        setIsMenuOpen(false);
      },
      className: `py-2 px-3 rounded-md text-sm font-medium transition-colors duration-300 ${
        activeTab === id
          ? 'text-red-earth-700'
          : 'text-gray-600 hover:text-red-earth-600'
      }`
    }, label)
  );

  return (
    React.createElement('header', { className: 'bg-cream/80 backdrop-blur-sm shadow-sm sticky top-0 z-50' },
      React.createElement('div', { className: 'container mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'flex items-center justify-between h-20' },
          React.createElement('div', { className: 'flex-shrink-0' },
            React.createElement('h1', { className: 'text-2xl font-serif text-red-earth-700' }, 'Aglaé & Briac')
          ),
          React.createElement('div', { className: 'hidden md:block' },
            React.createElement('nav', { className: 'flex items-center space-x-4' },
              navLinks.map(link => React.createElement(NavLink, { key: link.id, ...link }))
            )
          ),
          React.createElement('div', { className: 'md:hidden' },
            React.createElement('button', {
              onClick: () => setIsMenuOpen(!isMenuOpen),
              className: 'inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-red-earth-600 focus:outline-none'
            },
              React.createElement('svg', { className: 'h-6 w-6', stroke: 'currentColor', fill: 'none', viewBox: '0 0 24 24' },
                React.createElement('path', { strokeLinecap: 'round', strokeLinejoin: 'round', strokeWidth: '2', d: isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16" })
              )
            )
          )
        )
      ),
      isMenuOpen && (
        React.createElement('div', { className: 'md:hidden' },
          React.createElement('nav', { className: 'px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center' },
            navLinks.map(link => React.createElement(NavLink, { key: link.id, ...link }))
          )
        )
      )
    )
  );
};

export default Header;