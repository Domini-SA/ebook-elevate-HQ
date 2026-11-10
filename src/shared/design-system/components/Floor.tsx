import { motion } from 'motion/react';
import type { MouseEvent, ReactNode } from 'react';

import { needleAngle } from '@/shared/floors';
import { duration, easing } from '@/shared/motion/tokens';

import { cn } from '../cn';

/*
 * Floor button (07, assinatura): botão redondo do painel. Off: tinta com número âmbar. Lit: vermelho com anel de
 * tinta de 6 px e número branco (4,17:1, texto grande). Desktop 70 px no 07; aqui 56 px para o painel caber em telas de 768 px de altura. Passa de tinta para vermelho
 * em 150 ms quando a seção entra. O andar aceso também ganha aria-current, então a cor não é a única pista.
 */
export function FloorButton({
  label,
  lit,
  href,
  a11y,
  onClick,
  size = 'l',
  className,
}: {
  label: string;
  lit: boolean;
  href: string;
  a11y: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
  size?: 'l' | 's';
  className?: string;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      aria-label={a11y}
      aria-current={lit ? 'location' : undefined}
      className={cn(
        'grid shrink-0 place-items-center rounded-round border-ink display transition-[background-color,color,border-width] duration-(--motion-duration-fast) ease-(--motion-ease-standard)',
        size === 'l' ? 'size-14 text-floor' : 'size-11 text-[1.375rem]',
        lit
          ? 'border-[6px] bg-signal text-on-primary'
          : 'border-0 bg-surface-ink text-accent-on-ink hover:bg-primary-hover',
        className,
      )}
    >
      <span aria-hidden>{label}</span>
    </a>
  );
}

/**
 * Floor indicator (07, assinatura): semicírculo do visor acima da cabine. A seta gira até o andar da seção visível
 * em 400 ms; com reduced-motion o MotionConfig corta o giro e ela salta. O texto do andar fica no DOM.
 */
export function FloorIndicator({ floor, label, className }: { floor: string; label: string; className?: string }) {
  return (
    <div className={cn('flex flex-col items-center', className)}>
      <svg aria-hidden viewBox="0 0 120 68" className="w-full" fill="none">
        <path d="M8 62a52 52 0 0 1 104 0" className="stroke-ink" strokeWidth="7" strokeLinecap="butt" />
        <motion.g
          style={{ originX: 0.5, originY: 1 }}
          initial={false}
          animate={{ rotate: needleAngle(floor) }}
          transition={{ duration: duration.indicator, ease: easing.standard }}
        >
          <path d="M60 62V22" className="stroke-ink" strokeWidth="3.5" strokeLinecap="round" />
        </motion.g>
        <circle cx="60" cy="62" r="6" className="fill-ink" />
      </svg>
      <p className="sr-only" aria-live="polite">
        {label}
      </p>
    </div>
  );
}

/** Capacity plaque (07, assinatura): placa de cabine, rótulo em mono e uma frase curta. */
export function Plaque({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn('border-2 border-border bg-surface px-3.5 py-3 text-ink shadow-hard', className)}>
      <p className="font-mono text-label-s font-bold uppercase">{label}</p>
      <div className="mt-1.5 text-body-s leading-[1.3] font-semibold">{children}</div>
    </div>
  );
}
