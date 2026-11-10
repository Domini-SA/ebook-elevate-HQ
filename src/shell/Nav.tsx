import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { nav, panel } from '@/shared/content';
import { cn, container, FloorsIcon } from '@/shared/design-system';
import { SECTION_FLOORS } from '@/shared/floors';
import { rideTo, useElevator } from '@/shared/motion/elevator';
import { cascade, cascadeItem, duration, easing } from '@/shared/motion/tokens';
import { Link, usePathname } from '@/shared/router';

/*
 * Nav (07): logo e links em mono no âmbar, "My library" em placa. Celular e tablet: botão "Floors" (44 px+) abre o
 * painel de andares em tela de tinta; cada andar é âncora de seção e o aceso marca onde o leitor está. Foco vai
 * para o "Close" ao abrir e volta ao "Floors" ao fechar.
 */
export function Nav() {
  const path = usePathname();
  const { floor } = useElevator();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  const toggle = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const home = path === '/';

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const btn = toggle.current;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenOn(null);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      btn?.focus();
    };
  }, [open]);

  const close = () => setOpenOn(null);

  return (
    <header className="sticky top-0 z-50 bg-bg">
      <div className={cn(container, 'flex min-h-[4.5rem] items-center justify-between gap-6')}>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center display text-logo font-black"
          aria-label={`${nav.brand}, lobby`}
        >
          {nav.brand}
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {nav.links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-11 items-center label underline-offset-4 hover:underline"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={nav.library.href}
                aria-current={path === nav.library.href ? 'page' : undefined}
                className="inline-flex min-h-11 items-center border-2 border-border px-3 label transition-colors hover:bg-ink hover:text-bg"
              >
                {nav.library.label}
              </Link>
            </li>
          </ul>
        </nav>

        <button
          ref={toggle}
          type="button"
          className="on-ink inline-flex min-h-11 items-center gap-2 rounded-round bg-ink px-4 label text-on-ink lg:hidden"
          aria-expanded={open}
          aria-controls="floors-menu"
          onClick={() => setOpenOn(path)}
        >
          <FloorsIcon />
          {nav.floors}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="floors-menu"
            aria-label={panel.label}
            className="on-ink fixed inset-0 z-50 flex flex-col overflow-y-auto bg-surface-ink px-5 pb-8 text-on-ink lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : duration.base, ease: easing.standard }}
          >
            <div className="flex min-h-[4.5rem] items-center justify-between">
              <span className="display text-logo text-accent-on-ink">{nav.brand}</span>
              <button
                ref={closeBtn}
                type="button"
                onClick={close}
                className="inline-flex min-h-11 items-center rounded-round border-2 border-accent-on-ink px-4 label text-accent-on-ink"
              >
                {nav.close}
              </button>
            </div>
            <p className="mt-4 label text-on-ink-soft">{nav.choose}</p>
            <motion.ul className="mt-3" variants={cascade} initial="hidden" animate="shown">
              {Object.entries(SECTION_FLOORS)
                .sort(([a], [b]) => (a === 'G' ? -1 : b === 'G' ? 1 : a === 'PH' ? 1 : b === 'PH' ? -1 : +a - +b))
                .map(([label, s]) => {
                  const lit = home && floor === label;
                  return (
                    <motion.li key={label} variants={cascadeItem}>
                      <Link
                        href={`/#${s.id}`}
                        aria-current={lit ? 'location' : undefined}
                        onClick={(e) => {
                          close();
                          if (home && rideTo(s.id, label)) e.preventDefault();
                        }}
                        className={cn(
                          'flex min-h-14 items-center gap-5 hover:text-accent-on-ink',
                          lit && 'text-accent-on-ink',
                        )}
                      >
                        <span
                          aria-hidden
                          className={cn(
                            'grid size-11 place-items-center rounded-round display text-[1.375rem]',
                            lit ? 'bg-signal text-on-primary' : 'text-accent-on-ink',
                          )}
                        >
                          {label}
                        </span>
                        <span className="display text-nav-big font-extrabold normal-case">{s.name}</span>
                      </Link>
                    </motion.li>
                  );
                })}
            </motion.ul>
            <Link
              href={nav.library.href}
              onClick={close}
              className="mt-8 inline-flex min-h-12 items-center border border-on-ink-soft px-4 text-body-s"
            >
              {nav.libraryLine}
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
