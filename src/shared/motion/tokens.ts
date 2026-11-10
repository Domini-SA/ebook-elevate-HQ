import type { Transition, Variants } from 'motion/react';

// Valores do 07 (motion/duration e motion/easing) em segundos. Só transform e opacity (08, Desempenho).
export const duration = {
  fast: 0.15, // andar aceso, botão pressionado
  base: 0.24, // entrada de seção
  indicator: 0.4, // seta do semicírculo
  doors: 0.9, // portas da cabine
} as const;

export const easing = {
  standard: [0.2, 0, 0, 1],
  // Assenta sem passar do ponto: entrada de seção.
  settle: [0.2, 0.8, 0.2, 1],
  // Portas: arrancam e freiam como motor, sem mola.
  mechanical: [0.7, 0, 0.3, 1],
  exit: [0.4, 0, 1, 1],
} as const satisfies Record<string, Transition['ease']>;

/** Atraso entre linhas do diretório (60 ms no 07). */
export const STAGGER = 0.06;

// Entrada de seção (07): o bloco sobe 16 px e aparece, uma vez.
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  shown: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.44, ease: easing.settle, delay: i * STAGGER },
  }),
};

export const pageVariants: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: duration.base, ease: easing.standard } },
  exit: { opacity: 0, transition: { duration: duration.fast, ease: easing.exit } },
};

export const cascade: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: STAGGER, delayChildren: 0.04 } },
};
export const cascadeItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.44, ease: easing.settle } },
};
