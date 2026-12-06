import { cls } from '../cls.js';
import { positionClass } from '../position-class.js';

export const PopupClasses = (props, colors, classes) => {
  const { size } = props;
  return {
    base: {
      common: cls(
        'left-1/2 top-1/2 transition-transform ease-material-in motion-reduce:transition-none transform -translate-x-1/2 z-40 max-w-full max-h-full overflow-hidden overscroll-contain md:no-safe-areas md:max-h-[calc(100%_-_env(safe-area-inset-top)_-_env(safe-area-inset-bottom))] md:top-[calc(50%_+_(env(safe-area-inset-top)_-_env(safe-area-inset-bottom))_/_2)]',
        colors.bg,
        positionClass('fixed', classes),
        size
      ),
      ios: 'duration-400 md:rounded-lg',
      material: ' md:rounded-[1.75rem]',
      opened: {
        common: '-translate-y-1/2',
        material: cls('ease-material-in-popup duration-400'),
      },
      closed: { common: 'translate-y-full', material: 'duration-400' },
    },
    backdrop: {
      common:
        'fixed z-40 w-full h-full left-0 top-0 bg-black/50 transition-opacity ease-material-in duration-400',
      opened: '',
      closed: 'opacity-0 pointer-events-none',
    },
  };
};
