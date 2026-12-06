import { cls } from '../cls.js';

export const NavbarColors = (colorsProp, dark) => {
  const colors = {
    bgIos: cls('bg-ios-light-surface-2', dark('dark:bg-ios-dark-surface-2')),
    // Background of a `translucent` iOS bar. It replaces the default bgIos so
    // an opaque theme surface (e.g. ios-dark-surface-2) cannot cover the
    // translucent fill. The dark fill goes through the provider's dark context
    // (not any `.dark` ancestor), so `dark={false}` keeps the light fill.
    // A caller-supplied bgIos is kept (see below).
    translucentBgIos: cls(
      'translucent',
      dark('dark:bg-[rgba(29,29,31,0.9)]')
    ),
    bgMaterial: cls('bg-md-light-surface-2', dark('dark:bg-md-dark-surface-2')),
    textIos: cls('text-black', dark('dark:text-white')),
    textMaterial: cls(
      'text-md-light-on-surface',
      dark('dark:text-md-dark-on-surface')
    ),
    ...colorsProp,
  };
  // Keep a caller-supplied iOS background on translucent bars, as before.
  if (colorsProp?.bgIos && !colorsProp?.translucentBgIos) {
    colors.translucentBgIos = cls(colorsProp.bgIos, 'translucent');
  }
  return colors;
};
