import plannerImg from '@/assets/photos/writing-in-planner.jpg';
import { cover, sample } from '@/shared/content';
import { ButtonLink, Eyebrow, Reveal, Section } from '@/shared/design-system';
import { FLOORS } from '@/shared/floors';

/*
 * 4 — Inside the ebook (04: amostra do ebook + amostra do The Daily Pass): uma página real do capítulo do andar 4 ao
 * lado da página do planner do mesmo dia, sobre o cinza das portas. Texto de verdade, no DOM, nada em imagem.
 */
export function Sample() {
  const four = FLOORS.find((f) => f.label === '4')!;
  return (
    <Section id="sample" floor="4" labelledBy="sample-title" className="bg-surface-door">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-12">
        <div>
          <Reveal>
            <Eyebrow>{sample.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal as="h2" i={1} id="sample-title" className="mt-3 display text-h2">
            {sample.title}
          </Reveal>
        </div>
        <Reveal as="p" i={2} className="max-w-[32rem] text-body-l">
          {sample.body}
        </Reveal>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:items-start">
        {/* Página do ebook */}
        <Reveal as="figure" className="bg-surface p-6 shadow-hard md:p-9">
          <figcaption className="sr-only">{sample.pageLabel}</figcaption>
          <p className="label text-text-soft-surface">{sample.chapterKicker}</p>
          <h3 className="mt-2 font-display text-h3 font-extrabold">{sample.chapter}</h3>
          {sample.paragraphs.map((p) => (
            <p key={p} className="mt-4 max-w-[34rem] text-body-m">
              {p}
            </p>
          ))}
          <p className="mt-5 border-l-4 border-signal pl-4 text-body-m font-semibold">{sample.rule}</p>
          <p className="mt-8 text-right font-mono text-label-s font-bold text-text-soft-surface">{sample.pageNumber}</p>
        </Reveal>

        {/* Página do planner, mesmo andar */}
        <div>
          <Reveal as="figure" i={1} className="bg-surface shadow-hard md:mt-10 md:rotate-[1.5deg]">
            <figcaption className="sr-only">{sample.passLabel}</figcaption>
            <p className="bg-bg px-6 pt-5 pb-3 display text-[2rem] leading-none">{cover.passTitle}</p>
            <div className="px-6 pt-4 pb-6">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-label-s font-bold uppercase">{cover.floor}</p>
                  <p className="display text-[4.5rem] leading-[0.85]">{four.label}</p>
                </div>
                <p className="label text-text-soft-surface">{sample.passWeek}</p>
              </div>
              <ul className="mt-5">
                {four.today.map((t) => (
                  <li key={t} className="flex items-center gap-3 border-t border-border-soft py-3 text-body-m">
                    <span aria-hidden className="size-5 shrink-0 border-2 border-border" />
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-3 label text-text-soft-surface">{sample.passNote}</p>
              <span aria-hidden className="mt-6 block h-px bg-border-soft" />
            </div>
          </Reveal>
          <Reveal i={2} className="mt-8">
            <img
              src={plannerImg}
              alt={sample.photoAlt}
              width={1024}
              height={683}
              loading="lazy"
              decoding="async"
              className="aspect-[3/2] w-full object-cover object-[50%_60%] shadow-hard"
            />
          </Reveal>
        </div>
      </div>

      <Reveal className="mt-10">
        <ButtonLink href={sample.file} download variant="ghost">
          {sample.cta}
        </ButtonLink>
      </Reveal>
    </Section>
  );
}
