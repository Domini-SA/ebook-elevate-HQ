import type { MouseEvent } from 'react';

import { capacity, panel } from '@/shared/content';
import { FloorButton, FloorIndicator, Plaque } from '@/shared/design-system';
import { FLOORS, floorTarget, SECTION_FLOORS } from '@/shared/floors';
import { rideTo, useElevator } from '@/shared/motion/elevator';

/** Clique num andar: viagem com portas até a seção (ou corte direto com reduced-motion). Sem JS, a âncora funciona. */
export const ride = (label: string) => (e: MouseEvent<HTMLAnchorElement>) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  if (rideTo(floorTarget(label), SECTION_FLOORS[label] ? label : '2')) e.preventDefault();
};

/** Nome do andar para leitor de tela: a seção, se for uma; senão o capítulo do diretório. */
export const floorName = (label: string) =>
  SECTION_FLOORS[label]?.name ?? FLOORS.find((f) => f.label === label)?.name ?? label;

/*
 * Painel de andares (04/07): fixo na lateral no desktop (≥ 1200), em duas colunas de seis, com o indicador em cima e
 * a placa "Capacity" embaixo. É navegação: <nav aria-label="Floors">, cada botão é um link real para a âncora e o
 * andar aceso tem aria-current="location". Ordem de leitura: o painel vem depois do conteúdo (App o põe no fim).
 */
export function FloorPanel() {
  const { floor } = useElevator();
  // Ordem do 05: 11 PH / 9 10 / 7 8 / 5 6 / 3 4 / G 2 — o térreo embaixo.
  const rows = [...FLOORS].reverse().reduce<string[][]>((acc, f, i) => {
    if (i % 2 === 0) acc.push([]);
    acc[acc.length - 1]!.unshift(f.label);
    return acc;
  }, []);

  return (
    <nav
      aria-label={panel.label}
      className="fixed top-[5.25rem] right-[max(1.25rem,calc(50vw-43.5rem))] z-30 hidden w-[11.5rem] flex-col items-center gap-3 border-2 border-border bg-bg px-3 pt-3 pb-4 shadow-hard xl:flex"
    >
      <FloorIndicator floor={floor} label={panel.indicator(floor)} className="w-28" />
      <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
        {rows.flat().map((label) => (
          <li key={label}>
            <FloorButton
              label={label}
              lit={label === floor}
              href={`#${floorTarget(label)}`}
              a11y={panel.floorA11y(label, floorName(label))}
              onClick={ride(label)}
            />
          </li>
        ))}
      </ul>
      <Plaque label={capacity.label} className="mt-2 w-full shadow-none">
        {capacity.text}
      </Plaque>
    </nav>
  );
}
