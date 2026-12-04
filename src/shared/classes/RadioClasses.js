import { cls } from '../cls.js';
import { positionClass } from '../position-class.js';

export const RadioClasses = (props, colors, classes, darkClasses) => {
  return {
    base: cls(
      `cursor-pointer inline-flex align-middle`,
      'has-[input:focus-visible]:outline-solid has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-primary rounded-full',
      positionClass('relative', classes),
      darkClasses('dark:touch-ripple-white')
    ),
    iconWrap: {
      common:
        'flex items-center justify-center rounded-full transition-colors duration-150 ease-material-in',
      ios: 'w-5.5 h-5.5 border',
      material: 'w-5 h-5 border-2',
      notChecked: {
        ios: colors.borderIos,
        material: colors.borderMaterial,
      },
      checked: {
        ios: colors.borderCheckedIos,
        material: colors.borderCheckedMaterial,
      },
    },
    icon: {
      common: 'transition-transform-opacity duration-150 ease-material-in',
      ios: 'text-primary',
      material: `w-3 h-3 rounded-full ${colors.bgCheckedMaterial}`,
      notChecked: 'opacity-0 scale-50 motion-reduce:scale-100',
      checked: 'opacity-100',
    },
    indeterminateIcon: {
      common: 'bg-white w-3/4',
      ios: 'h-0.25',
      material: 'h-0.5',
    },
    input: {
      // Visually hidden, but still reachable by keyboard and screen readers.
      common: 'sr-only',
    },
  };
};
