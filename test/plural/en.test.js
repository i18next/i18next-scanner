import Parser from '../../src/parser';
import { cardinal, ordinal } from './inputs';

test('English emits two cardinal forms and does not reuse explicit zero', () => {
  const parser = new Parser({ compatibilityJSON: 'v4', lngs: ['en'], pluralFallback: false });
  parser.set('explicit', { ...cardinal, defaultValue_zero: 'None' });
  parser.set('item', cardinal);
  parser.set('rank', ordinal);
  expect(parser.get()).toEqual({
    en: { translation: {
      explicit_zero: 'None', explicit_one: 'One', explicit_other: 'Other', item_one: 'One', item_other: 'Other',
      rank_ordinal_one: 'Ordinal one', rank_ordinal_two: 'Ordinal two',
      rank_ordinal_few: 'Ordinal few', rank_ordinal_other: 'Ordinal other',
    } },
  });
});
