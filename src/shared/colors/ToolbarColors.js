import { cls } from '../cls.js';

export const ToolbarColors = (colorsProp = {}, dark) => {
  return {
    bgIos: cls('bg-ios-light-surface-2', dark('dark:bg-ios-dark-surface-2')),
    // Dark fill for the `translucent` iOS bar. Gated through the provider's
    // dark context (not any `.dark` ancestor) so `dark={false}` keeps the
    // light fill that matches its black text.
    translucentBgIos: dark('dark:bg-[rgba(29,29,31,0.9)]'),
    bgMaterial: cls('bg-md-light-surface-2', dark('dark:bg-md-dark-surface-2')),
    tabbarHighlightBgIos: 'bg-primary',
    tabbarHighlightBgMaterial: cls(
      'bg-md-light-primary',
      dark('dark:bg-md-dark-primary')
    ),
    ...colorsProp,
  };
};
