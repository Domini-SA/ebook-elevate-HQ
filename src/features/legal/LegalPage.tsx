import { motion } from 'motion/react';

import { legal } from '@/shared/content';
import { Eyebrow, ShortPage } from '@/shared/design-system';
import { cascadeItem } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';

/** Páginas legais (04: /terms, /privacy, /refund; 07 rodapé: /cookies): folha branca, leitura longa. */
export function LegalPage({ path }: { path: string }) {
  const doc = legal[path]!;
  const others = Object.entries(legal).filter(([p]) => p !== path);
  return (
    <ShortPage stateKey={path} tone="light">
      <ShortPage.Item>
        <Eyebrow>{doc.eyebrow}</Eyebrow>
      </ShortPage.Item>
      <ShortPage.Item as="h1" className="mt-3 max-w-[56rem] display text-h2">
        {doc.title}
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-4 text-body-s text-text-soft-surface">
        {doc.updated}
      </ShortPage.Item>
      <div className="mt-10 max-w-[40rem]">
        {doc.sections.map((s) => (
          <motion.section key={s.h} variants={cascadeItem} className="border-t-2 border-border py-6">
            <h2 className="font-display text-h3 font-extrabold">{s.h}</h2>
            <p className="mt-2 text-body-m text-text-soft-surface">{s.p}</p>
          </motion.section>
        ))}
      </div>
      <ShortPage.Item className="flex max-w-[40rem] flex-wrap gap-x-8 gap-y-1 border-t-2 border-border pt-5">
        {others.map(([p, d]) => (
          <Link key={p} href={p} className="inline-flex min-h-11 items-center label underline-offset-4 hover:underline">
            {d.eyebrow}
          </Link>
        ))}
      </ShortPage.Item>
    </ShortPage>
  );
}
