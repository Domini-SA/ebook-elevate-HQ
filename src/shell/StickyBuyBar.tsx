import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

import { stickyBar } from '@/shared/content';
import { Link } from '@/shared/router';
import { useElevator } from '@/shared/motion/elevator';
import { duration, easing } from '@/shared/motion/tokens';

/*
 * Sticky buy bar (07, celular e tablet, < 1200): tinta, o andar da seção atual aceso e o CTA âmbar com preço.
 * Aparece quando o CTA do herói sai por cima da tela e some quando a seção de preço (Fare) ou o rodapé entram.
 */
export function StickyBuyBar() {
  const [show, setShow] = useState(false);
  const { floor } = useElevator();

  useEffect(() => {
    const cta = document.querySelector('#hero-cta');
    const hiders = [...document.querySelectorAll('#fare, footer')];
    let passed = false;
    const covering = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === cta) passed = !e.isIntersecting && e.boundingClientRect.top < 0;
        else if (e.isIntersecting) covering.add(e.target);
        else covering.delete(e.target);
      });
      setShow(passed && covering.size === 0);
    });
    [cta, ...hiders].forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="on-ink fixed inset-x-0 bottom-0 z-40 bg-surface-ink xl:hidden"
          initial={{ y: 96 }}
          animate={{ y: 0 }}
          exit={{ y: 96 }}
          transition={{ duration: duration.base, ease: easing.standard }}
        >
          <div className="flex min-h-[5.5rem] items-center gap-4 px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <span
              role="img"
              aria-label={stickyBar.floorA11y(floor)}
              className="grid size-12 shrink-0 place-items-center rounded-round bg-signal display text-[1.75rem] text-on-primary"
            >
              {floor}
            </span>
            <Link
              href="/checkout"
              className="inline-flex min-h-14 flex-1 items-center justify-center rounded-sm bg-bg px-4 font-semibold text-ink active:translate-y-0.5"
            >
              {stickyBar.cta}
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
