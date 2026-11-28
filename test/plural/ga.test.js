import Parser from '../../src/parser';
import { cardinal, ordinal } from './inputs';

test('Irish emits five cardinal forms without zero', () => {
  const parser = new Parser({ compatibilityJSON: 'v4', lngs: ['ga'], pluralFallback: false });
  parser.set('item', cardinal);
  parser.set('rank', ordinal);
  expect(parser.get()).toEqual({
    ga: { translation: {
      item_one: 'One', item_two: 'Two', item_few: 'Few', item_many: 'Many', item_other: 'Other',
      rank_ordinal_one: 'Ordinal one', rank_ordinal_other: 'Ordinal other',
    } },
  });
});
