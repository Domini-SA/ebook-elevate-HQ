import { readFileSync } from 'node:fs';

import { PRICE_VALUE } from './content';
import { FLOORS, floorTarget, needleAngle } from './floors';

describe('prédio', () => {
  it('tem 12 andares, do G ao PH (12 × 7 = 84 passes)', () => {
    expect(FLOORS.map((f) => f.label)).toEqual(['G', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', 'PH']);
    expect(FLOORS.every((f) => f.today.length === 3)).toBe(true);
  });

  it('manda o botão para a seção ou para a linha do diretório', () => {
    expect(floorTarget('4')).toBe('sample');
    expect(floorTarget('PH')).toBe('faq');
    expect(floorTarget('3')).toBe('floor-3');
  });

  it('gira a seta de −80° (G) a +80° (PH)', () => {
    expect(needleAngle('G')).toBe(-80);
    expect(needleAngle('PH')).toBe(80);
    expect(needleAngle('7')).toBeCloseTo(7.27, 1);
  });

  it('tem o mesmo preço que o servidor de checkout (PRICES)', () => {
    const src = readFileSync(new URL('../../server/checkout.mjs', import.meta.url), 'utf8');
    expect(/const PRICES = \{ kit: (\d+) \}/.exec(src)?.[1]).toBe(String(PRICE_VALUE));
  });
});
