import { distance, nearest } from './nearest';

const KNOWN = ['/', '/access', '/checkout', '/terms', '/privacy', '/refund', '/cookies'];

describe('endereço mais próximo do 404', () => {
  it('mede a distância de edição', () => {
    expect(distance('acess', 'access')).toBe(1);
    expect(distance('', 'abc')).toBe(3);
  });

  it('sugere o endereço com erro de digitação', () => {
    expect(nearest('/refnud', KNOWN)).toBe('/refund');
    expect(nearest('/Acess/', KNOWN)).toBe('/access');
  });

  it('não inventa sugestão para endereço sem parecido', () => {
    expect(nearest('/wp-admin/login.php', KNOWN)).toBeNull();
    expect(nearest('/xyz', KNOWN)).toBeNull();
  });
});
