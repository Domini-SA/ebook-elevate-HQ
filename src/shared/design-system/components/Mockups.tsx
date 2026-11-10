import { motion, useReducedMotion } from 'motion/react';

import { cover } from '@/shared/content';
import { duration, easing } from '@/shared/motion/tokens';

/** Quanto de cada porta fica à vista depois de aberta (% da folha): os batentes cinza do 05. */
const DOOR_REST = 16;

import { cn } from '../cn';

/*
 * Mockups do ebook e do planner (05/07): falso 3D vetorial, lombada em cinza-porta, sem foto e sem imagem de IA.
 * O texto escala pela largura do mockup (cqw). São decorativos: quem os usa dá o alt curto no contêiner.
 */
export function EbookCover({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('@container relative aspect-[270/350] select-none', className)}>
      {/* Lombada / espessura à direita */}
      <div className="absolute inset-y-[2%] right-0 w-[7%] skew-y-[-12deg] bg-surface-door" />
      <div className="absolute inset-y-0 right-[5%] left-0 flex flex-col bg-surface-ink p-[8%] shadow-mockup">
        <div className="flex items-start justify-between">
          <p className="font-mono text-[4.4cqw] font-bold tracking-[0.04em] text-on-ink uppercase">{cover.floors}</p>
          <span className="grid size-[17cqw] place-items-center rounded-round bg-signal display text-[11cqw] leading-none text-on-primary">
            G
          </span>
        </div>
        <p className="mt-auto display text-[17.5cqw] leading-[0.84] text-accent-on-ink">
          {cover.title.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}

export function DailyPass({ floor = '4', className }: { floor?: string; className?: string }) {
  return (
    <div aria-hidden className={cn('@container relative aspect-[250/300] select-none', className)}>
      <div className="absolute inset-y-[2%] right-0 w-[6%] skew-y-[10deg] bg-border-soft" />
      <div className="absolute inset-y-0 right-[4%] left-0 flex flex-col bg-surface text-ink shadow-mockup">
        <p className="bg-bg px-[8%] pt-[7%] pb-[5%] display text-[11.5cqw] leading-none">{cover.passTitle}</p>
        <div className="flex gap-[14%] px-[8%] pt-[6%]">
          <div>
            <p className="font-mono text-[4cqw] font-bold uppercase">{cover.floor}</p>
            <p className="display text-[27cqw] leading-[0.9]">{floor}</p>
          </div>
          <div>
            <p className="font-mono text-[4cqw] font-bold uppercase">{cover.today}</p>
            <p className="mt-[18%] flex gap-[5cqw]">
              <span className="size-[5.5cqw] rounded-round bg-ink" />
              <span className="size-[5.5cqw] rounded-round bg-surface-door" />
              <span className="size-[5.5cqw] rounded-round bg-surface-door" />
            </p>
          </div>
        </div>
        <div className="mt-auto space-y-[6cqw] px-[8%] pb-[10%]">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="block h-px bg-border-soft" />
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Cabin (07, assinatura): cabine com portas, luz vinda do teto, planner e ebook dentro. No herói as portas abrem
 * uma vez ao carregar (900 ms, easing mecânico, sem mola) e param rentes ao batente. Com reduced-motion já estão
 * abertas. A cabine é decorativa: o alt curto vem por `label`.
 */
export function Cabin({ label, className, floor = '4' }: { label: string; className?: string; floor?: string }) {
  const reduce = useReducedMotion();
  const door = (side: 'left' | 'right') => (
    <motion.div
      aria-hidden
      className={cn(
        'absolute inset-y-0 z-20 w-1/2 bg-surface-door',
        side === 'left' ? 'left-0 border-r border-border-soft' : 'right-0 border-l border-border-soft',
      )}
      initial={reduce ? false : { x: 0 }}
      animate={{ x: side === 'left' ? `-${100 - DOOR_REST}%` : `${100 - DOOR_REST}%` }}
      transition={{ duration: duration.doors, ease: easing.mechanical, delay: 0.25 }}
    >
      <span className={cn('absolute inset-y-0 w-px bg-border-soft', side === 'left' ? 'right-3' : 'left-3')} />
    </motion.div>
  );

  return (
    <div
      role="img"
      aria-label={label}
      className={cn('relative overflow-hidden border-8 border-ink bg-cabin', className)}
    >
      {/* Luz do teto e o facho no fundo da cabine */}
      <span aria-hidden className="absolute top-0 left-1/2 z-10 h-2 w-[38%] -translate-x-1/2 bg-surface" />
      <span
        aria-hidden
        className="absolute inset-y-0 left-1/2 w-[46%] -translate-x-1/2 bg-primary-hover [clip-path:polygon(18%_0,82%_0,100%_100%,0_100%)]"
      />
      <span aria-hidden className="absolute inset-y-0 left-1/2 w-[30%] -translate-x-1/2 bg-surface-ink/60" />
      <div className="absolute inset-0 z-10">
        <DailyPass floor={floor} className="absolute top-[7%] right-[9%] w-[54%] rotate-[-5deg]" />
        <EbookCover className="absolute bottom-[4%] left-[9%] w-[60%] rotate-[4deg]" />
      </div>
      {door('left')}
      {door('right')}
    </div>
  );
}

/**
 * Portas da viagem pelo painel (07, "Salto pelo painel"): fecham sobre a tela, a página pula, abrem na seção.
 * Só desenho: pointer-events-none, a rolagem nunca fica presa.
 */
export function RideDoors({ doors }: { doors: 'open' | 'closing' | 'opening' }) {
  const closed = doors === 'closing';
  const half = { duration: duration.doors / 2, ease: easing.mechanical };
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[70] overflow-hidden">
      <motion.div
        className="absolute inset-y-0 left-0 w-1/2 border-r-4 border-ink bg-surface-door"
        initial={false}
        animate={{ x: closed ? 0 : '-102%' }}
        transition={half}
      />
      <motion.div
        className="absolute inset-y-0 right-0 w-1/2 border-l-4 border-ink bg-surface-door"
        initial={false}
        animate={{ x: closed ? 0 : '102%' }}
        transition={half}
      />
    </div>
  );
}
