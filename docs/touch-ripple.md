Tailwind Capacitor comes with implementation of Material Design Touch Ripple effect.

It is enabled by default for Material theme.

With these extra utility classes we can control touch ripple "wave" color:

| Class | CSS |  |
| --- | --- | --- |
| `.touch-ripple-primary` | `--c-touch-ripple-color: color-mix(in srgb, var(--color-primary) 25%, transparent)` | Primary-colored wave (default for buttons, links, steppers) |
| `.touch-ripple-white` | `--c-touch-ripple-color: rgba(255, 255, 255, 0.3)` | White wave, for filled or dark surfaces |
| `.touch-ripple-black` | `--c-touch-ripple-color: rgba(0, 0, 0, 0.1)` | Black wave, for light surfaces (list items) |
| `.touch-ripple-current` | `--c-touch-ripple-color: color-mix(in srgb, currentColor 15%, transparent)` | Wave tinted with the element's text color |

Any other color works by setting `--c-touch-ripple-color` yourself (see the example below).

The wave grows from the touch point with a strong ease-out (250ms) while pressed and fades out (300ms) on release. With `prefers-reduced-motion: reduce` it only fades in and out, without growing.

For example:

```html
<!-- Button with a red touch ripple -->
<button class="[--c-touch-ripple-color:rgb(239_68_68/0.25)]">Click me</button>
```
