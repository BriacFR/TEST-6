import React from 'react';
import { GiftIcon } from './icons.js';

const Honeymoon = () => {
  return (
    React.createElement('div', { className: 'py-16 px-4 animate-fade-in-up' },
      React.createElement('div', { className: 'container mx-auto max-w-3xl text-center' },
        React.createElement('div', { className: 'bg-white p-8 md:p-16 rounded-lg shadow-lg relative overflow-hidden' },
          React.createElement('div', { className: 'absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-earth-400 to-red-earth-500' }),
          React.createElement(GiftIcon, { className: 'mx-auto mb-6 text-red-earth-500' }),
          React.createElement('h2', { className: 'text-4xl md:text-5xl font-serif text-red-earth-800 mb-4' }, 'Notre Voyage de Noces'),
          React.createElement('p', { className: 'text-gray-600 leading-relaxed max-w-2xl mx-auto mb-8' },
            "Le plus grand cadeau que vous puissiez nous faire est de célébrer cette journée à nos côtés. Si vous le désirez, vous pouvez participer à notre lune de miel et ainsi nous aider à créer nos premiers souvenirs en tant que jeunes mariés."
          ),
          React.createElement('a', {
            href: 'https://www.millemercismariage.com/aglaeetbriac/liste.html',
            target: '_blank',
            rel: 'noopener noreferrer',
            className: 'inline-block bg-red-earth-700 text-white font-bold py-3 px-8 rounded-md hover:bg-red-earth-800 transition-transform transform hover:scale-105 duration-300 shadow-lg'
          },
            'Participer à notre cagnotte'
          )
        )
      )
    )
  );
};

export default Honeymoon;