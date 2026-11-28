import i18next from 'i18next';
import Parser from '../../src/parser';
import { cardinal, ordinal } from './inputs';

test('Welsh emits all six cardinal forms and emits and resolves all six ordinal forms', async () => {
  const parser = new Parser({ compatibilityJSON: 'v4', lngs: ['cy'], pluralFallback: false });
  parser.set('item', cardinal);
  parser.set('rank', ordinal);
  const resources = parser.get();
  expect(resources).toEqual({
    cy: { translation: {
      item_zero: 'General', item_one: 'One', item_two: 'Two', item_few: 'Few', item_many: 'Many', item_other: 'Other',
      rank_ordinal_zero: 'Ordinal zero', rank_ordinal_one: 'Ordinal one', rank_ordinal_two: 'Ordinal two',
      rank_ordinal_few: 'Ordinal few', rank_ordinal_many: 'Ordinal many', rank_ordinal_other: 'Ordinal other',
    } },
  });
  const i18n = i18next.createInstance();
  await i18n.init({ lng: 'cy', fallbackLng: false, compatibilityJSON: 'v4', resources });
  expect([0, 1, 2, 3, 5, 10].map(count => i18n.t('rank', { count, ordinal: true })))
    .toEqual(['Ordinal zero', 'Ordinal one', 'Ordinal two', 'Ordinal few', 'Ordinal many', 'Ordinal other']);
});
