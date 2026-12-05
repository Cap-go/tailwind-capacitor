import { cls } from '../cls.js';
import { positionClass } from '../position-class.js';

export const LinkClasses = (
  props,
  { textColor, needsTouchRipple },
  classes
) => {
  const { iconOnly, tabbar } = props;
  return {
    base: {
      common: cls(
        !tabbar && textColor,
        `inline-flex space-x-1 rtl:!space-x-reverse justify-center items-center cursor-pointer select-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary`,
        needsTouchRipple &&
          `touch-ripple-primary ${positionClass('relative', classes)} z-10`
      ),
      notTabbar: {
        ios: `transition-opacity active:opacity-30 duration-300 active:duration-0`,
        material: needsTouchRipple ? '' : `active:opacity-55`,
      },
    },
    tabbar: {
      common: cls(
        positionClass('relative', classes),
        `w-full h-full transition-colors duration-200`
      ),
      material: 'font-medium text-sm z-10',
      active: 'c-tabbar-link-active',
      inactive: '',
    },
    toolbar: {
      common: cls(`h-full max-h-12`, iconOnly && 'c-touch-ripple-inset'),
      material: 'px-3 text-sm font-medium',
    },
    navbar: {
      common: cls(
        'inline-flex flex-row items-center gap-0.5 shrink-0',
        `h-full max-h-12`,
        iconOnly && 'c-touch-ripple-inset',
      ),
      // 44pt minimum hit target for icon-only iOS navbar links (material gets it from px-3).
      ios: cls(iconOnly && 'min-w-11'),
      material: 'px-3',
    },
  };
};
