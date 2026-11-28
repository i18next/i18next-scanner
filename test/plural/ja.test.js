import Parser from '../../src/parser';
import { cardinal, ordinal } from './inputs';

test('Japanese keeps its only form when pluralFallback is disabled', () => {
  const parser = new Parser({ compatibilityJSON: 'v4', lngs: ['ja'], pluralFallback: false });
  parser.set('explicit', { ...cardinal, defaultValue_zero: 'None' });
  parser.set('item', cardinal);
  parser.set('rank', ordinal);
  expect(parser.get()).toEqual({
    ja: { translation: {
      explicit_zero: 'None', explicit_other: 'Other', item_other: 'Other', rank_ordinal_other: 'Ordinal other',
    } },
  });
});
