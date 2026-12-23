import { useEffect, useRef, useState } from 'react';
import { getV1Bridge } from '../bridge/v1Bridge';

interface JoyState {
  visible: boolean;
  ox: number;
  oy: number;
  dx: number;
  dy: number;
}

declare global {
  interface Window {
    __OLU_JOY__?: { x: number; z: number; active: boolean };
  }
}

const MAX_RADIUS = 34;

export function FloatingJoystick({ enabled }: { enabled: boolean }) {
  const [joy, setJoy] = useState<JoyState>({ visible: false, ox: 0, oy: 0, dx: 0, dy: 0 });
  const pointerIdRef = useRef<number | null>(null);
  const originRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const keysRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    window.__OLU_JOY__ = { x: 0, z: 0, active: false };
    if (!enabled) return;

    const canStartOnTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return false;
      // Only activate on the live 3D canvas (never steal clicks from HUD, buttons, modals, inputs, docks)
      if (target.tagName !== 'CANVAS') return false;
      const b = getV1Bridge();
      if (!b) return false;
      const h = b.H.getState() as {
        screen: string;
        panel: string | null;
        dialog?: unknown;
        build?: { on?: boolean };
        shift?: unknown;
        cook?: unknown;
        travel?: boolean;
        fishing?: boolean;
        chapter?: unknown;
      };
      if (
        h.screen !== 'game' ||
        h.panel ||
        h.dialog ||
        h.build?.on ||
        h.shift ||
        h.cook ||
        h.travel ||
        h.fishing ||
        h.chapter
      ) {
        return false;
      }
      return true;
    };

    const stopJoy = () => {
      pointerIdRef.current = null;
      if (keysRef.current.size === 0) {
        window.__OLU_JOY__ = { x: 0, z: 0, active: false };
      }
      setJoy((j) => (j.visible ? { visible: false, ox: 0, oy: 0, dx: 0, dy: 0 } : j));
    };

    const applyKeys = () => {
      if (pointerIdRef.current !== null) return;
      let kx = 0;
      let kz = 0;
      if (keysRef.current.has('KeyA') || keysRef.current.has('ArrowLeft')) kx -= 1;
      if (keysRef.current.has('KeyD') || keysRef.current.has('ArrowRight')) kx += 1;
      if (keysRef.current.has('KeyW') || keysRef.current.has('ArrowUp')) kz -= 1;
      if (keysRef.current.has('KeyS') || keysRef.current.has('ArrowDown')) kz += 1;
      if (kx !== 0 || kz !== 0) {
        const len = Math.hypot(kx, kz);
        window.__OLU_JOY__ = { x: kx / len, z: kz / len, active: true };
      } else {
        window.__OLU_JOY__ = { x: 0, z: 0, active: false };
      }
    };

    const activePointers = new Set<number>();

    const onPointerDown = (e: PointerEvent) => {
      activePointers.add(e.pointerId);
      if (activePointers.size >= 2) {
        stopJoy();
        return;
      }
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (!canStartOnTarget(e.target)) return;

      pointerIdRef.current = e.pointerId;
      originRef.current = { x: e.clientX, y: e.clientY };
      window.__OLU_JOY__ = { x: 0, z: 0, active: true };
      setJoy({ visible: true, ox: e.clientX, oy: e.clientY, dx: 0, dy: 0 });
    };

    const onPointerMove = (e: PointerEvent) => {
      if (activePointers.size >= 2) {
        stopJoy();
        return;
      }
      if (pointerIdRef.current !== e.pointerId) return;
      const rawX = e.clientX - originRef.current.x;
      const rawY = e.clientY - originRef.current.y;
      const dist = Math.hypot(rawX, rawY);
      const clampedDist = Math.min(MAX_RADIUS, dist);
      const dx = dist > 0 ? (rawX / dist) * clampedDist : 0;
      const dy = dist > 0 ? (rawY / dist) * clampedDist : 0;
      window.__OLU_JOY__ = {
        x: dx / MAX_RADIUS,
        z: dy / MAX_RADIUS,
        active: true,
      };
      setJoy({ visible: true, ox: originRef.current.x, oy: originRef.current.y, dx, dy });
    };

    const onPointerUp = (e: PointerEvent) => {
      activePointers.delete(e.pointerId);
      if (pointerIdRef.current !== e.pointerId) return;
      stopJoy();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')) return;
      if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        keysRef.current.add(e.code);
        applyKeys();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (keysRef.current.delete(e.code)) {
        applyKeys();
      }
    };

    const onBlur = () => {
      keysRef.current.clear();
      stopJoy();
    };

    window.addEventListener('pointerdown', onPointerDown, true);
    window.addEventListener('pointermove', onPointerMove, true);
    window.addEventListener('pointerup', onPointerUp, true);
    window.addEventListener('pointercancel', onPointerUp, true);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);

    return () => {
      window.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('pointermove', onPointerMove, true);
      window.removeEventListener('pointerup', onPointerUp, true);
      window.removeEventListener('pointercancel', onPointerUp, true);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      window.__OLU_JOY__ = { x: 0, z: 0, active: false };
    };
  }, [enabled]);

  if (!enabled || !joy.visible) return null;

  return (
    <div
      className="v2-joy-base"
      aria-hidden="true"
      style={{
        left: joy.ox - 52,
        top: joy.oy - 52,
      }}
    >
      <div
        className="v2-joy-knob"
        style={{
          transform: `translate(${joy.dx}px, ${joy.dy}px)`,
        }}
      />
    </div>
  );
}
