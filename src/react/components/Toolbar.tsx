// @ts-nocheck
import React, { useState, useRef, useEffect } from 'react';
import { useTheme } from '../shared/use-theme.js';
import { useThemeClasses } from '../shared/use-theme-classes.js';
import { useDarkClasses } from '../shared/use-dark-classes.js';
import { ToolbarClasses } from '../../shared/classes/ToolbarClasses.js';
import { ToolbarColors } from '../../shared/colors/ToolbarColors.js';
import { ToolbarContext } from './ToolbarContext.tsx';

const Toolbar = (props) => {
  const {
    component = 'div',
    className,
    colors: colorsProp,

    bgClassName = '',
    innerClassName = '',

    outline,

    tabbar,
    tabbarIcons,
    tabbarLabels,

    top,
    ios,
    material,

    children,

    ref,

    ...rest
  } = props;

  const highlightElRef = useRef(null);
  const elRef = useRef(null);

  const Component = component;

  const [highlightStyle, setHighlightStyle] = useState({
    transform: '',
    width: '',
    visibility: undefined as 'hidden' | undefined,
  });
  const theme = useTheme({ ios, material });
  const themeClasses = useThemeClasses({ ios, material });
  const dark = useDarkClasses();

  const attrs = {
    ...rest,
  };

  const colors = ToolbarColors(colorsProp, dark);

  const isOutline = typeof outline === 'undefined' ? theme === 'ios' : outline;

  const c = themeClasses(
    ToolbarClasses(
      {
        ...props,
        outline: isOutline,
        bgClassName,
        innerClassName,
      },
      colors
    ),
    className
  );

  const hasHighlight = theme === 'material' && tabbar && !tabbarIcons;

  useEffect(() => {
    if (hasHighlight && highlightElRef.current) {
      const linksEl = highlightElRef.current.parentElement;
      const links = [...linksEl.children].filter(
        (el) => el !== highlightElRef.current
      );
      // The highlight lives in the links row, so left-safe and these vars are
      // the row's own insets (the ones its pl-safe/pr-safe use).
      const width = `calc((100% - var(--c-safe-area-left, 0px) - var(--c-safe-area-right, 0px)) / ${links.length})`;
      const activeIndex = links.indexOf(
        linksEl.querySelector('.c-tabbar-link-active')
      );

      setHighlightStyle({
        ...highlightStyle,
        width,
        transform: `translateX(${activeIndex * 100}%)`,
        // No active link: hide it rather than leave it in the inset gutter.
        visibility: activeIndex < 0 ? 'hidden' : undefined,
      });
    }
  }, [children]);
  return (
    <Component
      ref={(el) => {
        elRef.current = el;
        if (ref && typeof ref === 'function') ref(el);
        else if (ref) ref.current = el;
      }}
      className={c.base}
      {...attrs}
    >
      <ToolbarContext.Provider
        value={{ toolbar: true, tabbarLabels, tabbarIcons, tabbar }}
      >
        {theme === 'ios' && !top && <div className={c.bgBlur} />}
        {(theme === 'material' || !top) && <div className={c.bg} />}
        <div className={c.inner}>
          {children}
          {/* Inside the row so left-safe and the width read the row's own insets. */}
          {hasHighlight && (
            <span
              className={c.highlight}
              style={highlightStyle}
              ref={highlightElRef}
            />
          )}
        </div>
      </ToolbarContext.Provider>
    </Component>
  );
};

Toolbar.displayName = 'Toolbar';

export default Toolbar;
