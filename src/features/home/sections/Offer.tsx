import deskImg from '@/assets/photos/desk-notebook-coffee.jpg';
import panelImg from '@/assets/photos/elevator-panel-lit.jpg';
import laptopImg from '@/assets/photos/laptop-desk-clock.jpg';
import teaImg from '@/assets/photos/morning-tea-book.jpg';
import { capacity, ctaPriced, faq, fare, PRICE, who } from '@/shared/content';
import {
  ButtonLink,
  CheckIcon,
  CrossIcon,
  Eyebrow,
  FaqList,
  Plaque,
  PriceTag,
  Reveal,
  Section,
} from '@/shared/design-system';

/** 7 — Who it's for (04): placas de cabine. Para quem é, para quem não é e a capacidade. */
export function Who() {
  return (
    <Section id="who" floor="7" labelledBy="who-title" className="bg-bg">
      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div>
          <Reveal>
            <Eyebrow>{who.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal as="h2" i={1} id="who-title" className="mt-3 display text-h2">
            {who.title}
          </Reveal>
        </div>
        <Reveal i={2}>
          <Plaque label={capacity.label} className="max-w-[14rem]">
            {capacity.text}
          </Plaque>
        </Reveal>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-4 md:gap-8">
        {[
          { src: teaImg, alt: who.photos.morning },
          { src: laptopImg, alt: who.photos.desk },
        ].map((p, i) => (
          <Reveal key={p.src} i={i}>
            <img
              src={p.src}
              alt={p.alt}
              width={1024}
              height={683}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full border-2 border-border object-cover shadow-hard md:aspect-[3/2]"
            />
          </Reveal>
        ))}
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <Reveal className="border-2 border-border bg-surface p-6 shadow-hard md:p-8">
          <h3 className="label">{who.forTitle}</h3>
          <ul className="mt-3">
            {who.for.map((t) => (
              <li key={t} className="flex gap-3 border-t border-border-soft py-3.5 text-body-m">
                <CheckIcon className="mt-0.5 text-success" />
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal i={1} className="border-2 border-border bg-surface p-6 shadow-hard md:p-8">
          <h3 className="label">{who.notTitle}</h3>
          <ul className="mt-3">
            {who.not.map((t) => (
              <li key={t} className="flex gap-3 border-t border-border-soft py-3.5 text-body-m">
                <CrossIcon className="mt-0.5 text-error" />
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}

/*
 * 10 — The fare (04, Offer): a placa de tarifa grande, o que vem no download, o CTA único e as placas de reembolso e
 * aviso legal, em tinta. O botão aqui é a variante OnInk (âmbar com disco de tinta).
 */
export function Fare() {
  return (
    <Section id="fare" floor="10" labelledBy="fare-title" className="on-ink bg-surface-ink text-on-ink">
      <Reveal>
        <Eyebrow className="text-accent-on-ink">{fare.eyebrow}</Eyebrow>
      </Reveal>
      <Reveal as="h2" i={1} id="fare-title" className="mt-3 display text-h2 text-accent-on-ink">
        {fare.title}
      </Reveal>

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
        <Reveal>
          <PriceTag
            label={fare.tagLabel}
            price={PRICE}
            body={fare.tagBody}
            meta={fare.tagMeta}
            className="shadow-[6px_6px_0_0_var(--color-bg)]"
          />
          <img
            src={deskImg}
            alt={fare.photoAlt}
            width={1024}
            height={683}
            loading="lazy"
            decoding="async"
            className="mt-10 aspect-[3/2] w-full object-cover shadow-[6px_6px_0_0_var(--color-bg)]"
          />
        </Reveal>
        <div>
          <Reveal>
            <h3 className="label text-accent-on-ink">{fare.includedTitle}</h3>
            <ul className="mt-3">
              {fare.included.map((t) => (
                <li key={t} className="flex gap-3 border-t border-on-ink-soft/40 py-3 text-body-m">
                  <CheckIcon className="mt-0.5 text-accent-on-ink" />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal i={1} className="mt-8">
            <ButtonLink href="/checkout" variant="onInk" className="max-sm:w-full">
              {ctaPriced}
            </ButtonLink>
          </Reveal>
          <Reveal i={2} className="mt-10 grid gap-4 sm:grid-cols-2">
            <Plaque label={fare.refundLabel} className="shadow-[6px_6px_0_0_var(--color-bg)]">
              {fare.refund}
            </Plaque>
            <Plaque label={fare.noteLabel} className="shadow-[6px_6px_0_0_var(--color-bg)]">
              {fare.note}
            </Plaque>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/** PH — FAQ (04, "FAQ por andar"): acordeão, um aberto por vez. */
export function Faq() {
  return (
    <Section id="faq" floor="PH" labelledBy="faq-title" className="bg-bg">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)] lg:gap-14">
        <div>
          <Reveal>
            <Eyebrow>{faq.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal as="h2" i={1} id="faq-title" className="mt-3 display text-h2">
            {faq.title}
          </Reveal>
          <Reveal as="p" i={2} className="mt-5 max-w-[22rem] text-body-m">
            {faq.note}
          </Reveal>
          <Reveal i={3} className="mt-8 max-w-[22rem] max-lg:hidden">
            <img
              src={panelImg}
              alt={faq.photoAlt}
              width={1024}
              height={679}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full border-2 border-border object-cover shadow-hard"
            />
          </Reveal>
        </div>
        <Reveal>
          <FaqList items={faq.items} className="shadow-hard" />
        </Reveal>
      </div>
    </Section>
  );
}
