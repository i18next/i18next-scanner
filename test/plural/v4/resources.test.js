import i18next from 'i18next';
import Parser from '../../../src/parser';

describe('JSON v4 plural resources', () => {
  const v4 = { compatibilityJSON: 'v4', func: { list: ['t'] } };

  test('uses a cardinal default only for the ordinal selected by a static numeric count', () => {
    const parser = new Parser(v4);
    parser.parseFuncFromString(`
      t('number', { count: -2, ordinal: true, defaultValue_other: 'Cardinal' });
      t('identifier', { count: n, ordinal: true, defaultValue_other: 'Cardinal' });
    `);
    parser.parseTransFromString(`
      <Trans i18nKey="jsxNumber" count={2} tOptions={{ordinal: true, defaultValue_other: 'Cardinal'}} />;
      <Trans i18nKey="jsxIdentifier" count={n} tOptions={{ordinal: true, defaultValue_other: 'Cardinal'}} />;
    `);
    parser.set('explicit', { count: 2, ordinal: true, defaultValue: 'General', defaultValue_other: 'Cardinal', defaultValue_ordinal_two: '' });
    expect(parser.get()).toEqual({
      en: { translation: {
        number_ordinal_one: '', number_ordinal_two: 'Cardinal', number_ordinal_few: '', number_ordinal_other: '',
        identifier_ordinal_one: '', identifier_ordinal_two: '', identifier_ordinal_few: '', identifier_ordinal_other: '',
        jsxNumber_ordinal_one: '', jsxNumber_ordinal_two: 'Cardinal', jsxNumber_ordinal_few: '', jsxNumber_ordinal_other: '',
        jsxIdentifier_ordinal_one: '', jsxIdentifier_ordinal_two: '', jsxIdentifier_ordinal_few: '', jsxIdentifier_ordinal_other: '',
        explicit_ordinal_one: 'General', explicit_ordinal_two: '', explicit_ordinal_few: 'General', explicit_ordinal_other: 'General',
      } },
    });
  });

  test('preserves translations, fills empty forms, and honors the configured default callback', () => {
    const parser = new Parser({
      ...v4, lngs: ['en', 'ja'], removeUnusedKeys: true,
      defaultValue: (lng, ns, key, options) => `${lng}:${ns}:${key}:${options.defaultValue}`,
    });
    parser.resStore.en.translation = { msg_one: 'Saved', msg_other: '', unused: 'Old' };
    parser.resStore.ja.translation = { msg_other: 'Saved in Japanese' };
    const log = jest.spyOn(parser, 'log');
    parser.set('msg', { count: 2, defaultValue_one: '', defaultValue_other: 'New' });
    parser.set('msg', { count: 2, defaultValue_other: 'Later' });
    parser.set('missing', { count: 2, defaultValue: 'General', defaultValue_one: '' });
    expect(parser.get()).toEqual({
      en: { translation: { msg_one: 'Saved', msg_other: 'New', missing_one: '', missing_other: 'en:translation:missing:General' } },
      ja: { translation: { msg_other: 'Saved in Japanese', missing_other: 'ja:translation:missing:General' } },
    });
    expect(log.mock.calls.map(([message]) => message).filter(message => message.includes('has a different default value')))
      .toEqual([
        expect.stringContaining('msg_one'),
        expect.stringContaining('msg_other'),
      ]);
  });

  test('generated resources resolve in i18next 23', async () => {
    const parser = new Parser({ ...v4, contextFallback: false });
    parser.set('msg', { count: 2, defaultValue_one: 'One', defaultValue_other: 'Many', defaultValue_zero: 'None' });
    parser.set('rank', { count: 2, ordinal: true, defaultValue_ordinal_two: 'Second' });
    parser.set('friend', { count: 2, context: 'male', defaultValue_other: 'Boyfriends' });
    const i18n = i18next.createInstance();
    await i18n.init({ lng: 'en', compatibilityJSON: 'v4', resources: parser.get() });
    expect(i18n.t('msg', { count: 2 })).toBe('Many');
    expect(i18n.t('msg', { count: 0 })).toBe('None');
    expect(i18n.t('rank', { count: 2, ordinal: true })).toBe('Second');
    expect(i18n.t('friend', { count: 2, context: 'male' })).toBe('Boyfriends');
  });
});
