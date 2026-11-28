import i18next from 'i18next';
import Parser from '../../src/parser';
import { cardinal, ordinal } from './inputs';

test('Russian emits four cardinal forms and uses other for fractions', async () => {
  const parser = new Parser({ compatibilityJSON: 'v4', lngs: ['ru'], pluralFallback: false });
  parser.set('explicit', { ...cardinal, defaultValue_zero: 'None' });
  parser.set('item', cardinal);
  parser.set('rank', ordinal);
  const resources = parser.get();
  expect(resources).toEqual({
    ru: { translation: {
      explicit_zero: 'None', explicit_one: 'One', explicit_few: 'Few', explicit_many: 'Many', explicit_other: 'Other',
      item_one: 'One', item_few: 'Few', item_many: 'Many', item_other: 'Other', rank_ordinal_other: 'Ordinal other',
    } },
  });
  const i18n = i18next.createInstance();
  await i18n.init({ lng: 'ru', fallbackLng: false, compatibilityJSON: 'v4', resources });
  expect([1, 2, 5, 1.5].map(count => i18n.t('item', { count }))).toEqual(['One', 'Few', 'Many', 'Other']);
});
