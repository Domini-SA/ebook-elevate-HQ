import { useId, type InputHTMLAttributes, type Ref } from 'react';

import { cn } from '../cn';
import { AlertIcon } from './Icons';

/*
 * Field (07): campo de texto em superfície branca. Rótulo sempre visível em mono, caixa com contorno de tinta,
 * foco com anel azul de 3 px. Erro em texto ligado ao campo (aria-describedby), com ícone; nunca só a cor.
 */
export function Field({
  label,
  hint,
  error,
  className,
  inputRef,
  ...input
}: {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  inputRef?: Ref<HTMLInputElement>;
} & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="block label">
        {label}
      </label>
      <input
        id={id}
        ref={inputRef}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          'mt-2 block min-h-[3.25rem] w-full rounded-sm border-2 bg-surface px-4 text-body-m text-ink placeholder:text-text-soft-surface read-only:border-border-soft read-only:bg-disabled-bg read-only:text-disabled-text focus-visible:border-focus focus-visible:outline-3 focus-visible:outline-offset-0',
          error ? 'border-error' : 'border-border',
        )}
        {...input}
      />
      {error ? (
        <p id={`${id}-err`} className="mt-2 flex items-start gap-1.5 text-body-s text-error">
          <AlertIcon className="mt-0.5 size-4" />
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-2 text-body-s text-text-soft-surface">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
