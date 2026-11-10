import { AnimatePresence, motion } from 'motion/react';
import { useId, useState, type ReactNode } from 'react';

import { duration, easing } from '@/shared/motion/tokens';

import { cn } from '../cn';
import { DownIcon, UpIcon } from './Icons';

/*
 * Price tag (07): placa de tarifa, como a placa de inspeção da cabine. Plaque na seção de preço; Compact no
 * checkout e na barra.
 */
export function PriceTag({
  label,
  price,
  body,
  meta,
  compact = false,
  className,
}: {
  label: string;
  price: string;
  body?: string;
  meta?: string;
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'border-2 border-border bg-surface text-ink shadow-hard',
        compact ? 'px-3 py-2' : 'p-6 md:p-7',
        className,
      )}
    >
      <p className={cn('font-mono font-bold uppercase', compact ? 'text-label-s' : 'text-label')}>{label}</p>
      <p className={cn('display', compact ? 'text-price-s' : 'mt-2 text-price-l')}>{price}</p>
      {body && <p className="mt-4 max-w-[26rem] text-body-m text-text-soft-surface">{body}</p>}
      {meta && <p className="mt-3 label">{meta}</p>}
    </div>
  );
}

/*
 * Directory row (07, linha de conteúdo): placa do andar, nome do capítulo em mono e nota curta. Estados: default,
 * hover, current (andar aceso, "YOU ARE HERE"). É como a direção mostra o sumário, no lugar de lista numerada.
 */
export function DirectoryRow({
  id,
  label,
  name,
  note,
  current,
  here,
  onPick,
  a11y,
}: {
  id?: string;
  label: string;
  name: string;
  note: string;
  current: boolean;
  here: string;
  onPick: () => void;
  a11y: string;
}) {
  return (
    <button
      id={id}
      type="button"
      onClick={onPick}
      aria-pressed={current}
      aria-label={a11y}
      className={cn(
        'group grid w-full scroll-mt-24 grid-cols-[2.75rem_minmax(0,1fr)] items-center gap-x-4 gap-y-1 border-b border-on-ink-soft/40 px-3 py-2.5 text-left transition-colors duration-(--motion-duration-fast) hover:bg-primary-hover sm:grid-cols-[2.75rem_minmax(0,1fr)_auto] md:px-4',
        current && 'bg-primary-hover',
      )}
    >
      <span
        aria-hidden
        className={cn(
          'row-span-2 grid size-11 place-items-center border display text-[1.75rem] transition-colors duration-(--motion-duration-fast) sm:row-span-1',
          current ? 'border-signal bg-signal text-on-primary' : 'border-on-ink-soft text-accent-on-ink',
        )}
      >
        {label}
      </span>
      <span
        aria-hidden
        className={cn('font-mono text-row font-medium uppercase', current ? 'text-accent-on-ink' : 'text-on-ink')}
      >
        {name}
      </span>
      <span aria-hidden className="col-start-2 text-body-s text-on-ink-soft sm:col-start-3 sm:text-right">
        {note}
        {current && <span className="ml-3 font-mono text-label-s font-bold text-accent-on-ink uppercase">{here}</span>}
      </span>
    </button>
  );
}

/*
 * FAQ item (07): linha de 64 px com botão de 44 px. Fechado: seta para baixo em disco de tinta. Aberto: disco
 * aceso em vermelho sobre anel de tinta, seta para cima. Hover: fundo âmbar.
 */
export function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <div className="border-b-2 border-border bg-surface">
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="flex min-h-16 w-full items-center justify-between gap-6 px-4 py-3 text-left font-display text-[1.375rem] leading-tight font-extrabold transition-colors duration-(--motion-duration-fast) hover:bg-bg md:px-5"
        >
          {q}
          <span
            aria-hidden
            className={cn(
              'grid size-11 shrink-0 place-items-center rounded-round border-ink transition-colors duration-(--motion-duration-fast)',
              open ? 'border-2 bg-signal text-on-primary' : 'bg-ink text-accent-on-ink',
            )}
          >
            {open ? <UpIcon className="size-4" /> : <DownIcon className="size-4" />}
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-a`}
            role="region"
            aria-labelledby={`${id}-q`}
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: duration.base, ease: easing.standard }}
          >
            <p className="max-w-[40rem] px-4 pb-5 text-body-m text-text-soft-surface md:px-5">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FaqList({ items, className }: { items: { q: string; a: string }[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(1);
  return (
    <div className={cn('border-t-2 border-border', className)}>
      {items.map((it, i) => (
        <FaqItem key={it.q} q={it.q} a={it.a} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
      ))}
    </div>
  );
}

/** Linha do recibo/resumo em mono: rótulo à esquerda, valor à direita. */
export function TicketRow({ k, children }: { k: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[minmax(0,6.5rem)_minmax(0,1fr)] gap-4 border-t border-border-soft py-2.5">
      <dt className="label text-text-soft-surface">{k}</dt>
      <dd className="text-body-s font-semibold">{children}</dd>
    </div>
  );
}
