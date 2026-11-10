import { motion } from 'motion/react';

import { notFound } from '@/shared/content';
import { ButtonLink, cn, container, Eyebrow, FloorIndicator } from '@/shared/design-system';
import { cascade, cascadeItem } from '@/shared/motion/tokens';
import { Link, usePathname } from '@/shared/router';

import { nearest } from './nearest';

/*
 * 404 (04: mensagem curta, volta ao térreo). O visor do andar gira até o fim e não acha o 404; o botão leva ao
 * saguão. Se o endereço parece erro de digitação, sugere o mais próximo. O status 404 real vem do nginx.
 */
export function NotFoundPage() {
  const path = usePathname();
  const near = nearest(path, Object.keys(notFound.routes));
  return (
    <main id="content" className="min-h-[calc(100svh-4.5rem)] bg-bg">
      <motion.div
        variants={cascade}
        initial="hidden"
        animate="shown"
        className={cn(
          container,
          'grid items-center gap-10 py-14 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,16rem)]',
        )}
      >
        <div className="@container">
          <motion.div variants={cascadeItem}>
            <Eyebrow>{notFound.eyebrow}</Eyebrow>
          </motion.div>
          <motion.h1 variants={cascadeItem} className="mt-4 display text-[min(10rem,calc(100cqi/4.9))] leading-[0.84]">
            {notFound.title}
          </motion.h1>
          <motion.p variants={cascadeItem} className="mt-6 max-w-[30rem] text-body-l">
            {notFound.body}
          </motion.p>
          {near && near !== '/' && (
            <motion.p variants={cascadeItem} className="mt-3 text-body-m">
              {notFound.nearest(near)[0]}{' '}
              <Link href={near} className="font-mono font-bold underline underline-offset-4">
                {notFound.nearest(near)[1]}
              </Link>
              {notFound.nearest(near)[2]}
            </motion.p>
          )}
          <motion.div variants={cascadeItem} className="mt-8">
            <ButtonLink href="/">{notFound.home}</ButtonLink>
          </motion.div>
        </div>
        <motion.div variants={cascadeItem} className="max-lg:max-w-[12rem]">
          {/* A seta vai além do PH: não existe andar 404. */}
          <FloorIndicator floor="PH" label={notFound.eyebrow} />
        </motion.div>
      </motion.div>
    </main>
  );
}
