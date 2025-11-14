import React, { useState } from 'react';
import Header from './components/Header.js';
import Home from './components/Home.js';
import Photos from './components/Photos.js';
import Honeymoon from './components/Honeymoon.js';

const App = () => {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return React.createElement(Home);
      case 'photos':
        return React.createElement(Photos);
      case 'honeymoon':
        return React.createElement(Honeymoon);
      default:
        return React.createElement(Home);
    }
  };

  return (
    React.createElement('div', { className: 'min-h-screen flex flex-col' },
      React.createElement(Header, { activeTab: activeTab, setActiveTab: setActiveTab }),
      React.createElement('main', { className: 'flex-grow' }, renderContent()),
      React.createElement('footer', { className: 'text-center py-4 text-sm text-gray-500 bg-cream' },
        "Fait avec ❤️ pour le mariage d'Aglaé & Briac"
      )
    )
  );
};

export default App;