import { describe, expect, it } from 'vitest';
import { buildWhatsAppProductLink, buildWhatsAppProductMessage } from './whatsapp';

describe('whatsapp helpers', () => {
  it('generates a French message with product name and category', () => {
    const message = buildWhatsAppProductMessage({
      name: 'Carrelage Atlas',
      category: 'Promotion'
    });

    expect(message).toContain('Carrelage Atlas');
    expect(message).toContain('Promotion');
  });

  it('generates a fallback message when data is missing', () => {
    const message = buildWhatsAppProductMessage({});

    expect(message).toContain('produit non précisé');
    expect(message).toContain('catégorie non précisée');
  });

  it('returns a valid wa.me link with encoded text', () => {
    const link = buildWhatsAppProductLink({
      name: 'Carrelage Atlas',
      category: 'Liquidation'
    });

    expect(link.startsWith('https://wa.me/212667581456?text=')).toBe(true);
    expect(link).toContain('Carrelage%20Atlas');
  });
});
