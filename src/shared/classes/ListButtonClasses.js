import { cls } from '../cls.js';
import { positionClass } from '../position-class.js';

export const ListButtonClasses = (props, colors, classes) => {
  const { dividers } = props;
  return {
    base: ``,
    button: {
      common: cls(
        positionClass('relative', classes),
        dividers && 'hairline-b active:hairline-transparent',
        `flex items-center justify-center px-4 space-x-1 w-full transition-colors duration-300 active:duration-0 focus:outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary ${colors.touchRipple} overflow-hidden select-none`
      ),
      ios: cls('h-11', colors.textIos, colors.activeBgIos, colors.activeBgIos),
      material: cls('h-12', colors.textMaterial, colors.activeBgMaterial),
    },
  };
};
