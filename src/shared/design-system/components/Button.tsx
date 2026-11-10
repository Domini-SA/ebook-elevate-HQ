import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';

import { Link } from '@/shared/router';

import { cn } from '../cn';
import { DotsIcon, PlayIcon, UpIcon } from './Icons';

/*
 * Button (07): Primary (tinta + disco vermelho) no âmbar e no branco · OnInk (âmbar + disco de tinta) nas seções
 * escuras · Ghost (pequeno, branco, ▶) para ações secundárias. Sombra chapada 6/6; pressionado vira 2/2 e o botão
 * desce 4 px em 150 ms. Loading troca o triângulo por "•••" e trava o clique.
 */
export type Variant = 'primary' | 'onInk' | 'ghost';
type Size = 'l' | 'm';

const base =
  'group/btn inline-flex items-center justify-center text-center font-sans font-semibold select-none shadow-hard transition-[background-color,color,box-shadow,translate] duration-(--motion-duration-fast) ease-(--motion-ease-standard) active:translate-x-1 active:translate-y-1 active:shadow-pressed aria-disabled:pointer-events-none disabled:pointer-events-none disabled:shadow-none';

const sizes: Record<Variant, Record<Size, string>> = {
  primary: { l: 'min-h-16 gap-4 pr-7 pl-3 text-button-l', m: 'min-h-14 gap-3 pr-5 pl-2.5 text-button-m' },
  onInk: { l: 'min-h-16 gap-4 pr-7 pl-3 text-button-l', m: 'min-h-14 gap-3 pr-5 pl-2.5 text-button-m' },
  ghost: { l: 'min-h-12 gap-2.5 px-4 text-body-m', m: 'min-h-11 gap-2 px-3.5 text-body-s' },
};

const variants: Record<Variant, string> = {
  primary: 'bg-primary text-on-primary hover:bg-primary-hover disabled:bg-disabled-bg disabled:text-disabled-text',
  onInk:
    'bg-bg text-ink shadow-[6px_6px_0_0_var(--color-on-ink-soft)] hover:bg-surface active:shadow-[2px_2px_0_0_var(--color-on-ink-soft)] disabled:bg-disabled-bg disabled:text-disabled-text',
  ghost:
    'border-2 border-border bg-surface text-ink hover:bg-bg disabled:border-border-soft disabled:bg-disabled-bg disabled:text-disabled-text',
};

/** Disco do botão: vermelho com triângulo branco (Primary) ou tinta com triângulo âmbar (OnInk). */
function Disc({ variant, loading, size }: { variant: Variant; loading: boolean; size: Size }) {
  if (variant === 'ghost') return <PlayIcon className="size-3.5" />;
  return (
    <span
      aria-hidden
      className={cn(
        'grid shrink-0 place-items-center rounded-round group-disabled/btn:bg-disabled-text',
        size === 'l' ? 'size-11' : 'size-9',
        variant === 'primary' ? 'bg-signal text-on-primary' : 'bg-ink text-accent-on-ink',
      )}
    >
      {loading ? <DotsIcon className="size-5" /> : <UpIcon className={size === 'l' ? 'size-5' : 'size-4'} />}
    </span>
  );
}

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function Button({
  variant = 'primary',
  size = 'l',
  loading = false,
  className,
  children,
  ...rest
}: Common & { loading?: boolean; ref?: Ref<HTMLButtonElement> } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      className={cn(base, sizes[variant][size], variants[variant], loading && 'cursor-progress', className)}
      {...rest}
    >
      {variant !== 'ghost' && <Disc variant={variant} loading={loading} size={size} />}
      {children}
      {variant === 'ghost' && <Disc variant={variant} loading={loading} size={size} />}
    </button>
  );
}

export function ButtonLink({
  variant = 'primary',
  size = 'l',
  className,
  href,
  children,
  ...rest
}: Common & {
  href: string;
  id?: string;
  download?: boolean | string;
  'aria-label'?: string;
  onClick?: () => void;
}) {
  return (
    <Link href={href} className={cn(base, sizes[variant][size], variants[variant], className)} {...rest}>
      {variant !== 'ghost' && <Disc variant={variant} loading={false} size={size} />}
      {children}
      {variant === 'ghost' && <Disc variant={variant} loading={false} size={size} />}
    </Link>
  );
}
