import { useEffect, useSyncExternalStore } from 'react';

import { duration } from './tokens';

/*
 * Estado do elevador: o andar aceso (a seção visível) e a viagem pelo painel (07, "Salto pelo painel": portas
 * fecham, o visor conta, portas abrem na seção). A rolagem nunca fica presa: a viagem não bloqueia o scroll e o
 * link continua sendo uma âncora real.
 */
type State = { floor: string; doors: 'open' | 'closing' | 'opening' };

let state: State = { floor: 'G', doors: 'open' };
const listeners = new Set<() => void>();
const emit = (next: Partial<State>) => {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
};

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

export const useElevator = () => useSyncExternalStore(subscribe, () => state);

export const setFloor = (floor: string) => state.floor !== floor && emit({ floor });

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function arrive(id: string, floor: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: 'auto', block: 'start' });
  history.replaceState(null, '', `#${id}`);
  emit({ floor });
  // Foco vai para o título da seção (07, reduced-motion: "foco vai para o título dela").
  const heading = el.querySelector<HTMLElement>('h1, h2') ?? el;
  heading.setAttribute('tabindex', '-1');
  heading.focus({ preventScroll: true });
}

let timer: number | undefined;

/** Viagem até a seção `id` (andar `floor`). Sem a home na tela, deixa o link seguir sozinho. */
export function rideTo(id: string, floor: string) {
  if (!document.getElementById(id)) return false;
  window.clearTimeout(timer);
  if (reduced()) {
    arrive(id, floor);
    return true;
  }
  const half = (duration.doors / 2) * 1000;
  emit({ doors: 'closing', floor });
  timer = window.setTimeout(() => {
    arrive(id, floor);
    emit({ doors: 'opening' });
    timer = window.setTimeout(() => emit({ doors: 'open' }), half);
  }, half);
  return true;
}

/** A home liga as seções com data-floor: a que cruza o meio da tela acende o andar. */
export function useFloorSections() {
  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('[data-floor]')];
    const io = new IntersectionObserver(
      (entries) => {
        if (state.doors !== 'open') return;
        entries.forEach((e) => e.isIntersecting && setFloor(e.target.getAttribute('data-floor') ?? 'G'));
      },
      { rootMargin: '-45% 0px -54% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      io.disconnect();
      setFloor('G');
    };
  }, []);
}
