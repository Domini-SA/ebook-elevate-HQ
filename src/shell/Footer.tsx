import { BRAND, CONTACT, footer, TAGLINE } from '@/shared/content';
import { cn, container } from '@/shared/design-system';
import { Link } from '@/shared/router';

/** Rodapé (07): diretório do saguão, em tinta. Desktop em colunas, celular empilhado. */
export function Footer() {
  const link =
    'inline-flex min-h-9 items-center text-body-s underline-offset-4 hover:text-accent-on-ink hover:underline';
  return (
    <footer className="on-ink bg-surface-ink text-on-ink">
      <div className={cn(container, 'pt-12 pb-28 md:pt-16 xl:pr-[15rem] xl:pb-10 2xl:pr-[16rem]')}>
        <div className="grid gap-8 md:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,1fr))] md:gap-10">
          <div>
            <p className="display text-logo text-accent-on-ink">{BRAND}</p>
            <p className="mt-3 max-w-[16rem] text-body-s text-on-ink-soft">{TAGLINE}</p>
          </div>
          {footer.groups.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <h2 className="font-mono text-label-s font-bold text-on-ink-soft uppercase">{g.title}</h2>
              <ul className="mt-2">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={link}>
                      {l.label}
                    </Link>
                  </li>
                ))}
                {g.title === 'Help' && (
                  <li>
                    <a href={`mailto:${CONTACT}`} className={link}>
                      {CONTACT}
                    </a>
                  </li>
                )}
              </ul>
            </nav>
          ))}
        </div>
        <p className="mt-10 border-t border-on-ink-soft/50 pt-6 font-mono text-label-s font-bold text-on-ink-soft uppercase">
          {footer.bottom}
        </p>
      </div>
    </footer>
  );
}
