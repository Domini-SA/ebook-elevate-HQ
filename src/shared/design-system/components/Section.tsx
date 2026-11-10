import type { ReactNode } from 'react';

import { cn } from '../cn';

// 07: 1440 margem 56 · 1024 margem 40 · 768 margem 32 · 390 margem 20. Texto corrido até 640 px.
export const container = 'mx-auto w-full max-w-[90rem] px-5 md:px-8 lg:px-10 2xl:px-14';

/**
 * Seção da home. `floor` liga a seção ao painel (07): quando ela cruza o meio da tela, o andar acende e a seta do
 * indicador gira até ele. No desktop o conteúdo deixa a coluna direita livre para o painel fixo.
 */
export function Section({
  id,
  floor,
  className,
  labelledBy,
  children,
  inner,
}: {
  id?: string;
  floor?: string;
  className?: string;
  labelledBy?: string;
  children: ReactNode;
  inner?: string;
}) {
  return (
    <section id={id} data-floor={floor} aria-labelledby={labelledBy} className={cn('relative scroll-mt-16', className)}>
      <div className={cn(container, 'py-16 md:py-24 xl:pr-[15rem] 2xl:pr-[16rem]', inner)}>{children}</div>
    </section>
  );
}

/** Rótulo de seção em mono (label/mono). */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('label', className)}>{children}</p>;
}

/** Título em linhas (o Figma quebra cada título de propósito); vira uma frase só para o leitor de tela. */
export function Lines({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((l, i) => (
        <span key={l} className="block">
          {l}
          {i < lines.length - 1 && <span className="sr-only"> </span>}
        </span>
      ))}
    </>
  );
}
