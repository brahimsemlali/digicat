import { describe, expect, it } from 'vitest';
import { formatM2 } from './lib/format';

describe('formatM2', () => {
  it('formats a numeric value in French locale with m² suffix', () => {
    expect(formatM2(1234.5)).toBe('1 234,5 m²');
  });
});
