import i18next from 'i18next';
import Parser from '../../src/parser';
import { cardinal, ordinal } from './inputs';

test('French emits three cardinal forms and uses many for one million', async () => {
  const parser = new Parser({ compatibilityJSON: 'v4', lngs: ['fr'], pluralFallback: false });
  parser.set('item', cardinal);
  parser.set('rank', ordinal);
  const resources = parser.get();
  expect(resources).toEqual({
    fr: { translation: {
      item_one: 'One', item_many: 'Many', item_other: 'Other',
      rank_ordinal_one: 'Ordinal one', rank_ordinal_other: 'Ordinal other',
    } },
  });
  const i18n = i18next.createInstance();
  await i18n.init({ lng: 'fr', fallbackLng: false, compatibilityJSON: 'v4', resources });
  expect([0, 2, 1000000].map(count => i18n.t('item', { count }))).toEqual(['One', 'Other', 'Many']);
});
