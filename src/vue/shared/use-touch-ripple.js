import { ref, onMounted, onBeforeUnmount, watch } from 'vue';
import { TouchRipple } from '../../shared/touch-ripple-class.js';

export const useTouchRipple = (
  elRef,
  props,
  { addCondition, eventsElRef, context } = {}
) => {
  if (!eventsElRef) eventsElRef = elRef;
  const ripple = ref(null);
  let eventsAttached = false;

  const getEl = (reference) => {
    if (!reference || !reference.value) return null;
    let el = reference.value;
    if (el.$el) el = el.$el;
    return el;
  };

  const theme = () => {
    let value = context.value.theme || 'ios';
    if (props.ios) value = 'ios';
    if (props.material) value = 'material';
    return value;
  };
  const needsTouchRipple = () => {
    return (
      theme() === 'material' &&
      // Watched below: turning the provider flag off must detach the listeners.
      context.value.touchRipple &&
      props.touchRipple &&
      (addCondition ? addCondition() : true)
    );
  };
  const removeRipple = () => {
    if (ripple.value) ripple.value.remove();
    ripple.value = null;
  };

  // Small finger jitter must not cancel the press feedback.
  const MOVE_THRESHOLD = 10;
  let startX = 0;
  let startY = 0;
  const onPointerDown = (e) => {
    startX = e.clientX;
    startY = e.clientY;
    // A second pointer on the same control must not orphan the first wave.
    removeRipple();
    // getBoundingClientRect() is viewport-relative, so use client coordinates.
    ripple.value = new TouchRipple(getEl(elRef), e.clientX, e.clientY);
  };
  const onPointerMove = (e) => {
    if (
      Math.abs(e.clientX - startX) < MOVE_THRESHOLD &&
      Math.abs(e.clientY - startY) < MOVE_THRESHOLD
    )
      return;
    removeRipple();
  };
  const onPointerUp = () => {
    removeRipple();
  };

  const attachEvents = () => {
    if (!context.value.touchRipple || eventsAttached) return;
    eventsAttached = true;
    const el = getEl(eventsElRef);
    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerup', onPointerUp);
    // Leaving the control (mouse) never delivers pointerup here.
    el.addEventListener('pointerleave', onPointerUp);
    el.addEventListener('pointercancel', onPointerUp);
    el.addEventListener('contextmenu', onPointerUp);
  };
  const detachEvents = () => {
    eventsAttached = false;
    // Disabled mid-press: no pointerup will reach us any more.
    removeRipple();
    const el = getEl(eventsElRef);
    el.removeEventListener('pointerdown', onPointerDown);
    el.removeEventListener('pointermove', onPointerMove);
    el.removeEventListener('pointerup', onPointerUp);
    el.removeEventListener('pointerleave', onPointerUp);
    el.removeEventListener('pointercancel', onPointerUp);
    el.removeEventListener('contextmenu', onPointerUp);
  };

  watch(
    () => needsTouchRipple(),
    (newV) => {
      if (newV) attachEvents();
      else detachEvents();
    }
  );

  onMounted(() => {
    if (!getEl(eventsElRef) || !needsTouchRipple()) return;
    attachEvents();
  });

  onBeforeUnmount(() => {
    if (!getEl(eventsElRef) || !needsTouchRipple()) return;
    detachEvents();
  });
};
