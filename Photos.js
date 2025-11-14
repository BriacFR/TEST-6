import React from 'react';
import { CameraIcon } from './icons.js';

const Photos = () => {
  return (
    React.createElement('div', { className: 'py-16 px-4 animate-fade-in-up' },
      React.createElement('div', { className: 'container mx-auto max-w-3xl text-center' },
        React.createElement('div', { className: 'bg-white p-8 md:p-16 rounded-lg shadow-lg relative overflow-hidden' },
          React.createElement('div', { className: 'absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-earth-400 to-red-earth-500' }),
          React.createElement(CameraIcon, { className: 'mx-auto mb-6 text-red-earth-500' }),
          React.createElement('h2', { className: 'text-4xl md:text-5xl font-serif text-red-earth-800 mb-4' }, 'Les Photos du Mariage'),
          React.createElement('p', { className: 'text-gray-600 leading-relaxed max-w-2xl mx-auto mb-8' },
            "Un peu de patience... Nous partagerons ici les plus beaux souvenirs de cette journée inoubliable dès qu'ils seront prêts. Revenez bientôt !"
          ),
          React.createElement('button', {
            disabled: true,
            className: 'inline-flex items-center bg-red-earth-300 text-white font-bold py-3 px-8 rounded-md shadow-lg cursor-not-allowed'
          },
            'Voir les photos (Bientôt disponible)'
          ),
          React.createElement('p', { className: 'text-xs text-gray-400 mt-8' },
            "Merci d'avoir partagé ce moment avec nous."
          )
        )
      )
    )
  );
};

export default Photos;