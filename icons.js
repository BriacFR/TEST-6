import React from 'react';

const IconWrapper = ({ children, className }) => (
  React.createElement('svg', {
    xmlns: "http://www.w3.org/2000/svg",
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: className
  }, children)
);

export const CityHallIcon = ({ className }) => (
    React.createElement(IconWrapper, { className: className },
        React.createElement('line', { x1: "3", x2: "21", y1: "22", y2: "22" }),
        React.createElement('line', { x1: "6", x2: "6", y1: "18", y2: "11" }),
        React.createElement('line', { x1: "10", x2: "10", y1: "18", y2: "11" }),
        React.createElement('line', { x1: "14", x2: "14", y1: "18", y2: "11" }),
        React.createElement('line', { x1: "18", x2: "18", y1: "18", y2: "11" }),
        React.createElement('polygon', { points: "12 2 20 7 4 7" })
    )
);

export const CocktailIcon = ({ className }) => (
    React.createElement(IconWrapper, { className: className },
        React.createElement('path', { d: "M8 22h8" }),
        React.createElement('path', { d: "M12 11v11" }),
        React.createElement('path', { d: "m19 3-7 8-7-8Z" })
    )
);

export const MapPinIcon = ({ className }) => (
  React.createElement(IconWrapper, { className: className },
    React.createElement('path', { d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" }),
    React.createElement('circle', { cx: "12", cy: "10", r: "3" })
  )
);

export const MusicIcon = ({ className }) => (
  React.createElement(IconWrapper, { className: className },
    React.createElement('path', { d: "M9 18V5l12-2v13" }),
    React.createElement('circle', { cx: "6", cy: "18", r: "3" }),
    React.createElement('circle', { cx: "18", cy: "16", r: "3" })
  )
);

export const GiftIcon = ({ className }) => (
    React.createElement(IconWrapper, { className: className },
        React.createElement('rect', { x: "3", y: "8", width: "18", height: "4", rx: "1" }),
        React.createElement('path', { d: "M12 8v13" }),
        React.createElement('path', { d: "M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" }),
        React.createElement('path', { d: "M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" })
    )
);

export const CameraIcon = ({ className }) => (
    React.createElement(IconWrapper, { className: className },
        React.createElement('path', { d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" }),
        React.createElement('circle', { cx: "12", cy: "13", r: "3" })
    )
);

export const SendIcon = ({ className }) => (
    React.createElement(IconWrapper, { className: className },
        React.createElement('line', { x1: "22", y1: "2", x2: "11", y2: "13" }),
        React.createElement('polygon', { points: "22 2 15 22 11 13 2 9 22 2" })
    )
);

export const QuoteIcon = ({ className }) => (
    React.createElement(IconWrapper, { className: className },
        React.createElement('path', { d: "M3 21c3 0 7-1 7-8V5c0-1.25-.75-2-2-2H4c-1.25 0-2 .75-2 2v6c0 7 4 8 7 8Z" }),
        React.createElement('path', { d: "M14 21c3 0 7-1 7-8V5c0-1.25-.75-2-2-2h-4c-1.25 0-2 .75-2 2v6c0 7 4 8 7 8Z" })
    )
);