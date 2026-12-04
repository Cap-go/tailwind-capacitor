Certainly! I'll write the documentation for the range functionality in the range.md file. Here's the content you can add to the range.md file:

# Range Input Customization

The range input customization feature allows you to style the different parts of an HTML range input (slider) using Tailwind CSS classes. This functionality is provided by a custom plugin that adds two new variants: `range-thumb` and `range-track`.

## Usage

To use these custom variants, you can apply Tailwind CSS classes to your range input elements as follows:

```html
<input type="range" class="
  range-thumb:bg-blue-500 
  range-thumb:w-6 
  range-thumb:h-6 
  range-track:bg-gray-200 
  range-track:h-2
">
```

## Available Variants

### range-thumb
The range-thumb variant targets the slider thumb (the draggable part of the range input). Use this variant to customize the appearance of the thumb.

Example:

```html
<input type="range" class="range-thumb:bg-blue-500 range-thumb:w-6 range-thumb:h-6">
```

### range-track
The range-track variant targets the track of the range input (the line along which the thumb moves). Use this variant to customize the appearance of the track.

Example:

```html
<input type="range" class="range-track:bg-gray-200 range-track:h-2">
```

## Browser Compatibility

Both variants target the WebKit/Blink pseudo-elements (`::-webkit-slider-thumb`, `::-webkit-slider-runnable-track`) and the Firefox ones (`::-moz-range-thumb`, `::-moz-range-track`).

## Implementation Details

The variants are declared with `@custom-variant` in `registry/capacitor/styles/variants.css`, so they are available to any file that imports `tailwind-capacitor.css`. The Range component uses them for its thumb (an iOS-style white knob, or a Material dot that grows while pressed).
