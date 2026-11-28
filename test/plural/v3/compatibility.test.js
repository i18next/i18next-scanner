import Parser from '../../../src/parser';

test.each([{}, { compatibilityJSON: 'v3' }])('preserves legacy plural extraction (%j)', (version) => {
  const parser = new Parser({ ...version, lngs: ['en', 'ru'], func: { list: ['t'] } });
  const handler = jest.fn((key, options) => parser.set(key, options));
  parser.parseFuncFromString(`t('msg', {
    count: 2,
    context: 'male',
    defaultValue: 'One',
    defaultValue_plural: 'Many',
    defaultValue_one: 'V4 one',
    defaultValue_other: 'V4 other',
    ordinal: true,
    defaultValue_ordinal_two: 'Second'
  })`, handler);

  expect(handler).toHaveBeenCalledTimes(1);
  expect(handler).toHaveBeenCalledWith('msg', {
    count: 2,
    context: 'male',
    defaultValue: 'One',
    defaultValue_plural: 'Many',
  });
  expect(JSON.parse(parser.toJSON())).toEqual({
    en: { translation: { msg: 'One', msg_plural: 'Many', msg_male: 'One', msg_male_plural: 'Many' } },
    ru: {
      translation: {
        msg_0: 'One', msg_1: 'One', msg_2: 'One',
        msg_male_0: 'One', msg_male_1: 'One', msg_male_2: 'One',
      },
    },
  });
});

test.each([{}, { compatibilityJSON: 'v3' }])('preserves legacy Trans plural extraction (%j)', (version) => {
  const parser = new Parser({ ...version, lngs: ['en', 'ru'] });
  const handler = jest.fn((key, options) => parser.set(key, options));
  parser.parseTransFromString(`
    <Trans i18nKey="msg" count={n} tOptions={{
      context: 'male',
      defaultValue_plural: 'Many',
      defaultValue_one: 'V4 one',
      defaultValue_other: 'V4 other',
      ordinal: true,
      defaultValue_ordinal_two: 'Second'
    }}>One</Trans>;
  `, handler);

  expect(handler).toHaveBeenCalledTimes(1);
  const [key, options] = handler.mock.calls[0];
  expect(key).toBe('msg');
  expect({ ...options }).toStrictEqual({
    count: 0,
    context: 'male',
    defaultValue: 'One',
    defaultValue_plural: 'Many',
    defaultValue_one: 'V4 one',
    defaultValue_other: 'V4 other',
    ordinal: true,
    defaultValue_ordinal_two: 'Second',
    fallbackKey: false,
  });
  expect(JSON.parse(parser.toJSON())).toEqual({
    en: { translation: { msg: 'One', msg_plural: 'Many', msg_male: 'One', msg_male_plural: 'Many' } },
    ru: {
      translation: {
        msg_0: 'One', msg_1: 'One', msg_2: 'One',
        msg_male_0: 'One', msg_male_1: 'One', msg_male_2: 'One',
      },
    },
  });
});

test('uses the resolver’s legacy fallback without Intl.PluralRules', () => {
  const pluralRules = Intl.PluralRules;
  try {
    Intl.PluralRules = undefined;
    const parser = new Parser({ compatibilityJSON: 'v4', func: { list: ['t'] } });
    parser.parseFuncFromString("t('msg', { count: 2, ordinal: true, defaultValue: 'One', defaultValue_plural: 'Many', defaultValue_other: 'V4' });");
    expect(parser.get()).toEqual({ en: { translation: { msg: 'One', msg_plural: 'Many' } } });
  } finally {
    Intl.PluralRules = pluralRules;
  }
});
