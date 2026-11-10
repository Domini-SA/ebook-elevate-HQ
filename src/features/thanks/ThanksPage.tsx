import { motion } from 'motion/react';

import { readOrder, refundUntil } from '@/features/checkout/api';
import { mockupAlt, REFUND_DAYS, thanks } from '@/shared/content';
import { ButtonLink, Cabin, cn, container, Eyebrow, Lines, TicketRow } from '@/shared/design-system';
import { cascade, cascadeItem } from '@/shared/motion/tokens';
import { useLocation } from '@/shared/router';

/*
 * /thanks (04: confirmação, e-mail enviado, link para /access): "DOORS OPEN. YOU'RE IN.", o bilhete da viagem e a
 * cabine com as portas abrindo de novo. Sem ?ref= não confirma nada.
 */
export function ThanksPage() {
  const { search } = useLocation();
  const ref = search.get('ref')?.slice(0, 40);
  const order = readOrder();
  const at = order && order.id === ref ? new Date(order.at) : new Date();

  if (!ref) {
    return (
      <main id="content" className="min-h-[calc(100svh-4.5rem)] bg-bg">
        <motion.div variants={cascade} initial="hidden" animate="shown" className={cn(container, 'py-16 md:py-24')}>
          <motion.div variants={cascadeItem}>
            <Eyebrow>{thanks.none.eyebrow}</Eyebrow>
          </motion.div>
          <motion.h1 variants={cascadeItem} className="mt-4 display text-h2">
            <Lines lines={thanks.none.title} />
          </motion.h1>
          <motion.p variants={cascadeItem} className="mt-6 max-w-[36rem] text-body-l">
            {thanks.none.body}
          </motion.p>
          <motion.div variants={cascadeItem} className="mt-8 flex flex-col items-start gap-4 sm:flex-row">
            <ButtonLink href="/access">{thanks.none.library}</ButtonLink>
            <ButtonLink href="/" variant="ghost">
              {thanks.none.home}
            </ButtonLink>
          </motion.div>
        </motion.div>
      </main>
    );
  }

  return (
    <main id="content" className="min-h-[calc(100svh-4.5rem)] bg-bg">
      <motion.div
        variants={cascade}
        initial="hidden"
        animate="shown"
        className={cn(container, 'grid gap-10 py-12 md:py-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16')}
      >
        <div>
          <motion.div variants={cascadeItem}>
            <Eyebrow>{thanks.eyebrow(ref)}</Eyebrow>
          </motion.div>
          <motion.h1 variants={cascadeItem} className="mt-4 display text-h2">
            <Lines lines={thanks.title} />
          </motion.h1>
          <motion.p variants={cascadeItem} className="mt-6 max-w-[34rem] text-body-l">
            {thanks.body}
          </motion.p>
          <motion.div variants={cascadeItem} className="mt-8">
            <ButtonLink href="/access">{thanks.library}</ButtonLink>
          </motion.div>
          <motion.p variants={cascadeItem} className="mt-6 max-w-[30rem] text-body-s text-text-soft">
            {thanks.note}
          </motion.p>
          <motion.section
            variants={cascadeItem}
            aria-labelledby="ticket-title"
            className="mt-10 max-w-[30rem] border-2 border-border bg-surface p-5 shadow-hard"
          >
            <h2 id="ticket-title" className="font-mono text-label-s font-bold uppercase">
              {thanks.receipt}
            </h2>
            <p className="display text-[2.25rem] leading-none">{ref}</p>
            <dl className="mt-3">
              {thanks.rows(refundUntil(at, REFUND_DAYS)).map((r) => (
                <TicketRow key={r.key} k={r.key}>
                  {r.value}
                </TicketRow>
              ))}
            </dl>
          </motion.section>
        </div>
        <motion.div variants={cascadeItem} className="max-lg:hidden">
          <Cabin label={mockupAlt} floor="G" className="aspect-[350/470] w-full max-w-[26rem]" />
        </motion.div>
      </motion.div>
    </main>
  );
}
