import { cls } from '../cls.js';
import { positionClass } from '../position-class.js';

export const CheckboxClasses = (props, colors, classes, darkClasses) => {
  return {
    base: cls(
      `cursor-pointer inline-flex align-middle`,
      'has-[input:focus-visible]:outline-solid has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-primary',
      positionClass('relative', classes),
      darkClasses('dark:touch-ripple-white')
    ),
    iconWrap: {
      common: cls(
        `flex items-center justify-center text-white transition-colors duration-150 ease-material-in`,
        darkClasses('dark:text-black')
      ),
      ios: 'w-5.5 h-5.5 rounded-full border',
      material: 'w-4.5 h-4.5 rounded-sm border-2',
      notChecked: {
        ios: colors.borderIos,
        material: colors.borderMaterial,
      },
      checked: {
        ios: `${colors.bgCheckedIos} ${colors.borderCheckedIos}`,
        material: `${colors.bgCheckedMaterial} ${colors.borderCheckedMaterial}`,
      },
    },
    icon: {
      common: 'transition-transform-opacity duration-150 ease-material-in',
      notChecked: 'opacity-0 scale-50 motion-reduce:scale-100',
      checked: 'opacity-100',
    },
    indeterminateIcon: {
      common: cls(`bg-white w-3/4`, darkClasses('dark:bg-black')),
      ios: 'h-0.5 rounded-full',
      material: 'h-0.5',
    },
    // Visually hidden, but still reachable by keyboard and screen readers.
    input: 'sr-only',
  };
};
