import { cls } from '../cls.js';
import { positionClass } from '../position-class.js';

export const ToolbarClasses = (props, colors, classes) => {
  const {
    bgClassName = '',
    bgClass = '',
    outline,
    translucent,
    innerClassName = '',
    innerClass = '',
    tabbar,
    tabbarIcons,
    top,
  } = props;
  return {
    base: {
      common: cls(
        `w-full z-20`,
        positionClass('relative', classes),
        !top && 'pb-safe'
      ),
    },
    bg: {
      common: cls(
        'absolute w-full h-full left-0 top-0',
        outline && (top ? 'hairline-b' : 'hairline-t'),
        bgClassName || bgClass
      ),
      // A translucent bar uses only the translucent fill: keeping bgIos too
      // would let an opaque theme surface (e.g. ios-dark-surface-2) win.
      ios: translucent
        ? cls('translucent', colors.translucentBgIos)
        : colors.bgIos,
      material: cls(`${colors.bgMaterial}`),
    },
    inner: {
      common: cls(
        `flex relative justify-between items-center w-full overflow-hidden`,
        innerClassName || innerClass
      ),
      ios: cls('pl-2-safe pr-2-safe', tabbarIcons ? 'h-12.5' : 'h-11'),
      material: cls(
        !tabbar ? 'pl-2-safe pr-2-safe' : 'pl-safe pr-safe',
        tabbarIcons ? 'h-20' : 'h-14'
      ),
    },
    highlight: {
      common: cls(
        top ? 'bottom-0' : 'top-0',
        'absolute left-safe w-full h-0.5 duration-250 ease-material-in motion-reduce:transition-none pointer-events-none transition-transform'
      ),
      ios: colors.tabbarHighlightBgIos,
      material: colors.tabbarHighlightBgMaterial,
    },
  };
};
