// @ts-nocheck
import { useRef, useEffect, useContext } from 'react';
import { CapacitorContext } from './CapacitorContext.js';
import { TouchRipple } from '../../shared/touch-ripple-class.js';

export const useTouchRipple = (elRef, needsTouchRipple, eventsElRef) => {
  const context = useContext(CapacitorContext);
  if (!eventsElRef) eventsElRef = elRef;
  const ripple = useRef(null);
  const removeRipple = () => {
    if (ripple.current) ripple.current.remove();
    ripple.current = null;
  };

  // Small finger jitter must not cancel the press feedback.
  const MOVE_THRESHOLD = 10;
  const start = useRef({ x: 0, y: 0 });
  const onPointerDown = (e) => {
    start.current = { x: e.clientX, y: e.clientY };
    // A second pointer on the same control must not orphan the first wave.
    removeRipple();
    // getBoundingClientRect() is viewport-relative, so use client coordinates.
    ripple.current = new TouchRipple(elRef.current, e.clientX, e.clientY);
  };
  const onPointerMove = (e) => {
    if (
      Math.abs(e.clientX - start.current.x) < MOVE_THRESHOLD &&
      Math.abs(e.clientY - start.current.y) < MOVE_THRESHOLD
    )
      return;
    removeRipple();
  };
  const onPointerUp = () => {
    removeRipple();
  };

  const attachEvents = () => {
    if (!context.touchRipple) {
      // Disabled mid-press: the previous cleanup already dropped pointerup.
      removeRipple();
      return;
    }

    const el = eventsElRef.current;
    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerup', onPointerUp);
    // Leaving the control (mouse) never delivers pointerup here.
    el.addEventListener('pointerleave', onPointerUp);
    el.addEventListener('pointercancel', onPointerUp);
    el.addEventListener('contextmenu', onPointerUp);
  };
  const detachEvents = () => {
    const el = eventsElRef.current;
    el.removeEventListener('pointerdown', onPointerDown);
    el.removeEventListener('pointermove', onPointerMove);
    el.removeEventListener('pointerup', onPointerUp);
    el.removeEventListener('pointerleave', onPointerUp);
    el.removeEventListener('pointercancel', onPointerUp);
    el.removeEventListener('contextmenu', onPointerUp);
  };
  const onMounted = () => {
    if (!needsTouchRipple) removeRipple();
    if (!eventsElRef || !eventsElRef.current || !needsTouchRipple) return;
    attachEvents();
  };
  const onDestroy = () => {
    if (!eventsElRef || !eventsElRef.current || !needsTouchRipple) return;
    detachEvents();
  };

  useEffect(() => {
    onMounted();
    return () => onDestroy();
  });
};
