import { cls } from '../cls.js';
import { positionClass } from '../position-class.js';

export const ToggleClasses = (props, colors, classes, dark) => {
  return {
    base: {
      common: cls(
        positionClass('relative', classes),
        `cursor-pointer select-none inline-block align-middle relative transition-colors duration-250 ease-material-in rounded-full group`,
        // The input is visually hidden but focusable, so keyboard users get a ring.
        'has-[input:focus-visible]:outline-solid has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-primary',
        dark('dark:touch-ripple-white')
      ),
      ios: 'h-8 w-13 p-0.5',
      material: 'w-13 h-8 border-2',
      notChecked: {
        ios: colors.bgIos,
        material: cls(colors.bgMaterial, colors.borderMaterial),
      },
      checked: {
        ios: `${colors.checkedBgIos}`,
        material: cls(colors.checkedBgMaterial, colors.checkedBorderMaterial),
      },
    },
    inner: {
      ios: cls(
        'w-full h-full bg-white rounded-full block transition-transform duration-250 ease-material-in motion-reduce:transition-none transform',
        dark('dark:bg-transparent')
      ),
      notChecked: {},
      checked: {
        ios: 'scale-0',
      },
    },
    thumbWrap: {
      common:
        'rounded-full absolute transition-transform duration-250 ease-material-in motion-reduce:transition-none transform',
      ios: 'w-7 h-7 start-0.5 top-0.5',
      material: 'w-6 h-6 start-0.5 top-0.5',
      checked: {
        ios: cls('translate-x-5 rtl:!-translate-x-5'),
        material: cls(`translate-x-5 rtl:!-translate-x-5`),
      },
      notChecked: '',
    },
    thumb: {
      common:
        'w-full h-full rounded-full absolute transition-[transform,translate,scale,background-color] duration-250 ease-material-in motion-reduce:transition-colors transform start-0 top-0',
      ios: 'shadow-ios-toggle',
      material: 'group-active:scale-[1.1]',
      checked: {
        ios: cls(colors.checkedThumbBgIos),
        material: cls(colors.checkedThumbBgMaterial),
      },
      notChecked: {
        ios: colors.thumbBgIos,
        material: cls('scale-[0.666]', colors.thumbBgMaterial),
      },
    },
    input: {
      // Visually hidden, but still reachable by keyboard and screen readers.
      common: 'sr-only',
    },
  };
};
