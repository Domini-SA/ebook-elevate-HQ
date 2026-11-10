import { AnimatePresence, motion } from 'motion/react';
import { Fragment, useMemo, useState } from 'react';

import { BRAND, checkout, mockupAlt, PRICE_CENTS, PRODUCT_SLUG } from '@/shared/content';
import {
  AlertIcon,
  BackIcon,
  Button,
  cn,
  DailyPass,
  DownIcon,
  EbookCover,
  LockIcon,
  TicketRow,
  UpIcon,
} from '@/shared/design-system';
import { cascade, cascadeItem, duration, easing } from '@/shared/motion/tokens';
import { Link, useLocation } from '@/shared/router';

import { newOrderRef, saveOrder, startCheckout } from './api';

type State = 'idle' | 'processing' | 'network' | 'declined';

/*
 * Checkout 2thx (04: formulário, processando, recusado, erro de rede). O cartão é digitado na página hospedada da
 * 2thx (Stripe Connect via Dominipay); aqui fica a placa do pedido e o botão único. Recusado: o provedor volta com
 * ?payment=declined e o pedido continua. Erro de rede: tenta de novo sem cobrar duas vezes. Sucesso = /thanks.
 */
export function CheckoutPage() {
  const { search } = useLocation();
  const declined = ['declined', 'failed', 'canceled'].includes(search.get('payment') ?? '');
  const [state, setState] = useState<State>(declined ? 'declined' : 'idle');
  const [open, setOpen] = useState(false);
  const ref = useMemo(() => newOrderRef(), []);
  const busy = state === 'processing';

  const pay = async () => {
    if (busy) return;
    setState('processing');
    saveOrder(ref, PRODUCT_SLUG);
    try {
      window.location.assign(await startCheckout(PRODUCT_SLUG, ref));
    } catch {
      setState('network');
    }
  };

  const alert = state === 'network' ? checkout.network : state === 'declined' ? checkout.declined : null;

  return (
    <main id="content" className="grid min-h-svh md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      {/* Pedido, no âmbar */}
      <div className="bg-bg px-5 pt-5 pb-5 md:px-10 md:py-12 lg:pl-[max(3.5rem,calc(50vw-40rem))]">
        <div className="max-w-[26rem]">
          <Link
            href="/"
            className="-ml-1 inline-flex min-h-11 items-center gap-2 px-1 text-body-s font-semibold hover:underline"
          >
            <BackIcon className="size-4" />
            {checkout.back}
          </Link>
          <p className="mt-2 display text-logo">{BRAND}</p>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="order-summary"
            onClick={() => setOpen((o) => !o)}
            className="mt-4 flex min-h-12 w-full items-center justify-between gap-4 border-t-2 border-border pt-2 text-left text-body-m font-semibold md:hidden"
          >
            {checkout.summaryToggle}
            {open ? <UpIcon className="size-4" /> : <DownIcon className="size-4" />}
          </button>

          <div id="order-summary" className={cn('md:block', !open && 'hidden')}>
            <div role="img" aria-label={mockupAlt} className="relative mt-6 h-44 md:mt-10 md:h-56">
              <DailyPass className="absolute top-0 left-[30%] w-[38%] rotate-[-5deg]" />
              <EbookCover className="absolute bottom-0 left-0 w-[40%] rotate-[4deg]" />
            </div>
            <div className="mt-6 border-2 border-border bg-surface p-5 shadow-hard">
              <p className="font-mono text-label-s font-bold uppercase">{checkout.orderTitle}</p>
              <h1 className="mt-1 font-display text-[1.75rem] leading-none font-extrabold">{checkout.product}</h1>
              <p className="mt-2 text-body-s text-text-soft-surface">{checkout.productMeta}</p>
              <dl className="mt-4">
                <TicketRow k={checkout.subtotal}>{PRICE_CENTS}</TicketRow>
                <TicketRow k={checkout.tax}>{checkout.zero}</TicketRow>
                <TicketRow k={checkout.total}>{checkout.totalValue}</TicketRow>
              </dl>
            </div>
            <p className="mt-4 text-body-s">{checkout.oneTime}</p>
          </div>
        </div>
      </div>

      {/* Pagamento, no branco */}
      <div className="bg-surface px-5 pt-8 pb-16 md:px-12 md:pt-24 lg:px-20">
        <motion.div className="max-w-[26rem]" variants={cascade} initial="hidden" animate="shown">
          <motion.h2 variants={cascadeItem} className="display text-[2.5rem] leading-none">
            {checkout.title}
          </motion.h2>

          <AnimatePresence initial={false}>
            {alert && (
              <motion.div
                role="alert"
                className="overflow-hidden"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: duration.base, ease: easing.standard }}
              >
                <div className="mt-5 flex gap-3 border-2 border-error p-4 text-error">
                  <AlertIcon className="mt-0.5" />
                  <div>
                    <p className="text-body-s font-semibold">{alert.title}</p>
                    <p className="mt-1 text-body-s">{alert.body}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.p variants={cascadeItem} className="mt-5 text-body-m text-text-soft-surface">
            {checkout.body}
          </motion.p>

          <motion.div variants={cascadeItem} className="mt-6">
            <h3 className="label">{checkout.stepsTitle}</h3>
            <ol className="mt-2">
              {checkout.steps.map((s, i) => (
                <li key={s} className="flex items-center gap-4 border-t border-border-soft py-2.5 text-body-s">
                  <span
                    aria-hidden
                    className="grid size-7 shrink-0 place-items-center rounded-round bg-ink display text-[1rem] text-accent-on-ink"
                  >
                    {i === 0 ? 'G' : i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
          </motion.div>

          <motion.div variants={cascadeItem}>
            <Button onClick={pay} loading={busy} className="mt-7 w-full">
              <span role={busy ? 'status' : undefined}>
                {busy ? checkout.processing : state === 'idle' ? checkout.pay : checkout.retry}
              </span>
            </Button>
          </motion.div>

          {busy && <p className="mt-4 text-body-s text-text-soft-surface">{checkout.processingNote}</p>}
          {state === 'network' && (
            <Link href="/access" className="mt-3 inline-flex min-h-11 items-center text-body-s font-semibold underline">
              {checkout.checkLibrary}
            </Link>
          )}

          <motion.p
            variants={cascadeItem}
            className="mt-5 flex flex-wrap items-center gap-x-1.5 text-body-s text-text-soft-surface"
          >
            <LockIcon className="size-4" />
            {checkout.secure}
            {checkout.legal.map((l) => (
              <Fragment key={l.href}>
                <span aria-hidden>·</span>
                <Link href={l.href} className="inline-flex min-h-11 items-center hover:text-ink hover:underline">
                  {l.label}
                </Link>
              </Fragment>
            ))}
          </motion.p>
        </motion.div>
      </div>
    </main>
  );
}
