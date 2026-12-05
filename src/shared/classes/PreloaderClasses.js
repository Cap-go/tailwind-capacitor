import { cls } from '../cls.js';

export const PreloaderClasses = (props, colors, theme) => {
  const { size } = props;
  return {
    base: {
      common: cls(
        theme === 'ios' ? 'c-ios-preloader' : 'c-material-preloader',
        `inline-block ${size}`
      ),
      ios: colors.iconIos,
      material: `stroke-4 ${colors.iconMaterial}`,
    },
    inner: {
      common: `block w-full h-full`,
      // iOS spinner: 8 spokes stepping around once per second (slower when motion is reduced).
      ios: 'animate-preloader-ios motion-reduce:[animation-duration:2s]',
      material: 'motion-reduce:[&_svg]:[animation-duration:2s]',
    },
  };
};
