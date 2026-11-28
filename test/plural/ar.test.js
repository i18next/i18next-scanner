import i18next from 'i18next';
import Parser from '../../src/parser';
import { cardinal, ordinal } from './inputs';

test('Arabic emits and resolves all six cardinal forms, but only ordinal other', async () => {
  const parser = new Parser({ compatibilityJSON: 'v4', lngs: ['ar'], pluralFallback: false });
  parser.set('explicit', { ...cardinal, defaultValue_zero: 'None' });
  parser.set('item', cardinal);
  parser.set('rank', ordinal);
  const resources = parser.get();
  expect(resources).toEqual({
    ar: { translation: {
      explicit_zero: 'None', explicit_one: 'One', explicit_two: 'Two',
      explicit_few: 'Few', explicit_many: 'Many', explicit_other: 'Other',
      item_zero: 'General', item_one: 'One', item_two: 'Two', item_few: 'Few', item_many: 'Many', item_other: 'Other',
      rank_ordinal_other: 'Ordinal other',
    } },
  });
  const i18n = i18next.createInstance();
  await i18n.init({ lng: 'ar', fallbackLng: false, compatibilityJSON: 'v4', resources });
  expect([0, 1, 2, 3, 11, 100].map(count => i18n.t('item', { count })))
    .toEqual(['General', 'One', 'Two', 'Few', 'Many', 'Other']);
  expect(i18n.t('explicit', { count: 0 })).toBe('None');
});
