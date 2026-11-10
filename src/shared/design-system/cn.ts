import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// O tailwind-merge precisa conhecer a escala de texto própria, senão trata text-body-m como cor.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        {
          text: [
            'hero',
            'h2',
            'h3',
            'body-l',
            'body-m',
            'body-s',
            'label',
            'label-s',
            'row',
            'button-l',
            'button-m',
            'price-l',
            'price-s',
            'logo',
            'floor',
            'nav-big',
          ],
        },
      ],
      shadow: [{ shadow: ['hard', 'pressed', 'mockup'] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
