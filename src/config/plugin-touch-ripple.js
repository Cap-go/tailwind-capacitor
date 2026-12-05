const plugin = require('tailwindcss/plugin');

// Mirrors the `touch-ripple` utility in registry/capacitor/styles/utilities.css:
// a fixed circle scaled with transform (animating width/height forces layout every frame).
const easeOut = 'cubic-bezier(0.23, 1, 0.32, 1)';

module.exports = plugin(function({ addUtilities }) {
  const touchRippleUtilities = {
    '.touch-ripple': {
      position: 'relative',
      overflow: 'hidden',

      '&::before': {
        content: '""',
        position: 'absolute',
        top: '50%',
        left: '50%',
        width: 'max(250%, 12.5rem)',
        aspectRatio: '1',
        borderRadius: '50%',
        background: 'rgba(255, 255, 255, 0.3)',
        transform: 'translate(-50%, -50%) scale(0.1)',
        opacity: '0',
        transition: `opacity 300ms ${easeOut}, transform 0s linear 300ms`,
        pointerEvents: 'none',
      },

      '&:active::before': {
        transform: 'translate(-50%, -50%) scale(1)',
        opacity: '1',
        transition: `opacity 0s, transform 400ms ${easeOut}`,
      },

      '@media (prefers-reduced-motion: reduce)': {
        '&::before': {
          transform: 'translate(-50%, -50%) scale(1)',
          transition: 'opacity 150ms linear',
        },
        '&:active::before': {
          transition: 'opacity 0s',
        },
      },
    },

    '.touch-ripple-dark': {
      '&::before': {
        background: 'rgba(0, 0, 0, 0.1)',
      },
    },
  };

  addUtilities(touchRippleUtilities);
});
