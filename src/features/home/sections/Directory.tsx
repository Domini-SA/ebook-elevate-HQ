import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

import buttonsImg from '@/assets/photos/elevator-buttons.jpg';
import { directory, panel } from '@/shared/content';
import { ButtonLink, CheckIcon, DirectoryRow, Eyebrow, Reveal, Section } from '@/shared/design-system';
import { FLOORS, floorId } from '@/shared/floors';
import { duration, easing, STAGGER } from '@/shared/motion/tokens';

/*
 * 2 — The directory (04: "Directory" + "Pick your floor"): o sumário do prédio em linhas de diretório. Escolher um
 * andar acende a linha ("YOU ARE HERE") e troca o cartão do passo de hoje, com os três quadrados do The Daily Pass.
 * As linhas entram uma a uma a cada 60 ms (07, entrada de seção).
 */
export function Directory() {
  const [pick, setPick] = useState('4');
  const floor = FLOORS.find((f) => f.label === pick)!;

  return (
    <Section id="directory" floor="2" labelledBy="directory-title" className="on-ink bg-surface-ink text-on-ink">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-12">
        <div>
          <Reveal>
            <Eyebrow className="text-accent-on-ink">{directory.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal as="h2" i={1} id="directory-title" className="mt-3 display text-h2 text-accent-on-ink">
            {directory.title}
          </Reveal>
        </div>
        <Reveal as="p" i={2} className="max-w-[34rem] text-body-l text-on-ink">
          {directory.body}
        </Reveal>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-start">
        <motion.ul
          aria-label={directory.listLabel}
          className="border-t border-on-ink-soft/40"
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          variants={{ hidden: {}, shown: { transition: { staggerChildren: STAGGER } } }}
        >
          {FLOORS.map((f) => (
            <motion.li
              key={f.label}
              variants={{
                hidden: { opacity: 0, y: 16 },
                shown: { opacity: 1, y: 0, transition: { duration: 0.36, ease: easing.settle } },
              }}
            >
              <DirectoryRow
                id={floorId(f.label)}
                label={f.label}
                name={f.name}
                note={f.note}
                current={f.label === pick}
                here={panel.youAreHere}
                onPick={() => setPick(f.label)}
                a11y={directory.pickA11y(f.label, f.name)}
              />
            </motion.li>
          ))}
        </motion.ul>

        <div className="lg:sticky lg:top-24">
          <div
            aria-live="polite"
            className="border-2 border-border bg-surface p-6 text-ink shadow-[6px_6px_0_0_var(--color-bg)] md:p-7"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={floor.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: duration.base, ease: easing.settle }}
              >
                <p className="label">{directory.cardEyebrow(floor.label)}</p>
                <h3 className="mt-2 font-display text-h3 font-extrabold">
                  {directory.cardTitle(floor.label, floor.name)}
                </h3>
                <ul className="mt-5">
                  {floor.today.map((t) => (
                    <li key={t} className="flex items-center gap-3 border-t border-border-soft py-3 text-body-m">
                      <span aria-hidden className="grid size-6 shrink-0 place-items-center border-2 border-border">
                        <CheckIcon className="size-4 opacity-0" />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-body-s text-text-soft-surface">{directory.cardNote}</p>
              </motion.div>
            </AnimatePresence>
            <ButtonLink href="/checkout" size="m" className="mt-6">
              {directory.cardCta}
            </ButtonLink>
          </div>
          <img
            src={buttonsImg}
            alt={directory.photoAlt}
            width={1024}
            height={692}
            loading="lazy"
            decoding="async"
            className="mt-8 aspect-[16/9] w-full object-cover shadow-[6px_6px_0_0_var(--color-bg)]"
          />
        </div>
      </div>
    </Section>
  );
}
