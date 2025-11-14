import React from 'react';
import { CityHallIcon, CocktailIcon, MapPinIcon, MusicIcon } from './icons.js';

const Home = () => {
  const schedule = [
    { time: "11:00", event: "Cérémonie Civile", description: "Mairie du Vᵉ arrondissement", icon: React.createElement(CityHallIcon) },
    { time: "17:00", event: "Cocktail Dînatoire", description: "Pavillon du Lac, Parc des Buttes-Chaumont", icon: React.createElement(CocktailIcon) },
    { time: "22:00", event: "Soirée Dansante", description: "Jusqu'au bout de la nuit !", icon: React.createElement(MusicIcon) },
  ];

  return (
    React.createElement('div', { className: 'animate-fade-in-up' },
      React.createElement('section', { className: 'text-center py-16 px-4 bg-white' },
        React.createElement('div', { className: 'container mx-auto' },
           React.createElement('img', { 
            src: 'https://i.ibb.co/6g2r6Bq/couple-photo-placeholder.jpg', 
            alt: 'Aglaé et Briac', 
            className: 'w-48 h-48 object-cover rounded-full mx-auto mb-6 border-4 border-white shadow-lg'
          }),
          React.createElement('p', { className: 'max-w-2xl mx-auto text-gray-600 leading-relaxed text-lg' },
            "Bienvenue sur le site de notre mariage !",
            React.createElement('br'),
            "Vous y trouverez toutes les infos pour préparer cette belle journée.",
            React.createElement('br'),
            "Nous avons hâte de fêter cet événement avec vous !"
          ),
          React.createElement('p', { className: 'mt-4 font-serif text-2xl text-red-earth-700' }, 'Aglaé & Briac')
        )
      ),
      React.createElement('section', { className: 'py-16 px-4' },
        React.createElement('div', { className: 'container mx-auto' },
          React.createElement('h3', { className: 'text-3xl font-serif text-center text-red-earth-700 mb-12' }, 'Le Programme de la Journée'),
          React.createElement('div', { className: 'max-w-2xl mx-auto' },
            schedule.map((item, index) => (
              React.createElement('div', { key: index, className: 'flex items-center my-4' },
                React.createElement('div', { className: 'flex flex-col items-center mr-4' },
                  React.createElement('div', { className: 'bg-red-earth-600 text-white rounded-full h-10 w-10 flex items-center justify-center' }, item.icon),
                  index < schedule.length - 1 && React.createElement('div', { className: 'w-px h-16 bg-red-earth-200' })
                ),
                React.createElement('div', null,
                  React.createElement('p', { className: 'font-bold text-red-earth-800' }, `${item.time} - ${item.event}`),
                  React.createElement('p', { className: 'text-gray-500' }, item.description)
                )
              )
            ))
          )
        )
      ),
      React.createElement('section', { className: 'bg-white py-16 px-4' },
        React.createElement('div', { className: 'container mx-auto' },
          React.createElement('h3', { className: 'text-3xl font-serif text-center text-red-earth-800 mb-12' }, 'Les Lieux à Retenir'),
          React.createElement('div', { className: 'grid md:grid-cols-2 gap-8 max-w-4xl mx-auto' },
            React.createElement('div', { className: 'text-center p-6 border border-red-earth-100 rounded-lg' },
              React.createElement(MapPinIcon, { className: 'mx-auto mb-4 text-red-earth-500' }),
              React.createElement('h4', { className: 'text-xl font-semibold mb-2 text-red-earth-800' }, 'Cérémonie'),
              React.createElement('p', { className: 'text-gray-600' }, 'Mairie du Vᵉ arrondissement'),
              React.createElement('p', { className: 'text-gray-500 text-sm' }, '21 Place du Panthéon, 75005 Paris'),
              React.createElement('a', { href: 'https://www.google.com/maps/search/?api=1&query=Mairie+du+5e+arrondissement+de+Paris', target: '_blank', rel: 'noopener noreferrer', className: 'inline-block mt-4 text-sm text-red-earth-600 hover:text-red-earth-800 font-semibold' }, 'Voir sur la carte')
            ),
            React.createElement('div', { className: 'text-center p-6 border border-red-earth-100 rounded-lg' },
              React.createElement(MapPinIcon, { className: 'mx-auto mb-4 text-red-earth-500' }),
              React.createElement('h4', { className: 'text-xl font-semibold mb-2 text-red-earth-800' }, 'Réception & Soirée'),
              React.createElement('p', { className: 'text-gray-600' }, 'Pavillon du Lac'),
              React.createElement('p', { className: 'text-gray-500 text-sm' }, 'Parc des Buttes-Chaumont, 75019 Paris'),
              React.createElement('a', { href: 'https://www.google.com/maps/search/?api=1&query=Pavillon+du+Lac+Buttes+Chaumont+Paris', target: '_blank', rel: 'noopener noreferrer', className: 'inline-block mt-4 text-sm text-red-earth-600 hover:text-red-earth-800 font-semibold' }, 'Voir sur la carte')
            )
          )
        )
      )
    )
  );
};

export default Home;