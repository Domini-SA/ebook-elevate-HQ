import { ctaLabel, hero, mockupAlt } from '@/shared/content';
import { ButtonLink, Cabin, cn, container, Lines } from '@/shared/design-system';

/*
 * Herói (05, "Hero desktop 1440" e "Hero mobile 390"): "GOING UP. ONE FLOOR A DAY." à esquerda, a cabine com o
 * planner e o ebook ao centro e, no desktop, o painel de andares fixo à direita (FloorPanel). As portas abrem uma vez
 * ao carregar. O título é o LCP: texto HTML, sem animação de entrada. No celular o CTA vem antes da cabine, para
 * caber na primeira dobra.
 */
export function Hero() {
  return (
    <section
      id="lobby"
      data-floor="G"
      aria-labelledby="hero-title"
      className="relative scroll-mt-16 overflow-hidden bg-bg"
    >
      <div
        className={cn(
          container,
          'grid gap-8 pt-2 pb-12 md:pb-16 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:gap-10 xl:pr-[15rem] 2xl:pr-[16rem]',
        )}
      >
        <div className="@container flex flex-col">
          <h1 id="hero-title" className="display text-hero">
            <Lines lines={hero.title} />
          </h1>
          <div className="mt-6 grid gap-6 md:mt-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center lg:mt-auto lg:pt-10">
            <p className="max-w-[28rem] text-body-l">
              <span className="md:hidden">{hero.bodyShort}</span>
              <span className="max-md:hidden">{hero.body}</span>
            </p>
            <ButtonLink id="hero-cta" href="/checkout" className="max-sm:w-full">
              {ctaLabel}
            </ButtonLink>
          </div>
          <p className="mt-6 label leading-[1.6]">
            <span className="md:hidden">{hero.metaShort}</span>
            <span className="max-md:hidden">{hero.meta}</span>
          </p>
        </div>
        <Cabin label={mockupAlt} className="mx-auto aspect-[350/470] w-full max-w-[24rem] lg:max-w-none lg:self-end" />
      </div>
    </section>
  );
}
