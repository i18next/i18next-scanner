import Parser from '../../../src/parser';

describe('JSON v4 plural extraction', () => {
  const v4 = { compatibilityJSON: 'v4', func: { list: ['t'] } };

  test.each(['function', 'Trans', 'set'])('extracts cardinal and ordinal defaults via %s', (entry) => {
    const parser = new Parser(v4);
    const cardinal = { count: 2, ordinal: false, defaultValue_one: 'One', defaultValue_other: 'Many' };
    const ordinal = {
      count: 2,
      ordinal: true,
      defaultValue_ordinal_one: 'First',
      defaultValue_ordinal_two: 'Second',
      defaultValue_ordinal_few: 'Third',
      defaultValue_ordinal_other: 'Nth',
      defaultValue_zero: 'Not an ordinal form',
    };

    if (entry === 'function') {
      parser.parseFuncFromString(`t('msg', ${JSON.stringify(cardinal)}); t('rank', ${JSON.stringify(ordinal)});`);
    } else if (entry === 'Trans') {
      const { count: msgCount, ...msgOptions } = cardinal;
      const { count: rankCount, ...rankOptions } = ordinal;
      parser.parseTransFromString(`
        <Trans i18nKey="msg" count={${msgCount}} tOptions={${JSON.stringify(msgOptions)}} />;
        <Trans i18nKey="rank" count={${rankCount}} tOptions={${JSON.stringify(rankOptions)}} />;
      `);
    } else {
      parser.set('msg', cardinal);
      parser.set('rank', ordinal);
    }

    expect(parser.get()).toEqual({
      en: {
        translation: {
          msg_one: 'One', msg_other: 'Many',
          rank_ordinal_one: 'First', rank_ordinal_two: 'Second',
          rank_ordinal_few: 'Third', rank_ordinal_other: 'Nth',
        },
      },
    });
  });

  test.each(['function', 'Trans'])('only reads static form defaults from %s', (entry) => {
    const parser = new Parser({ ...v4, allowDynamicKeys: true });
    const first = "defaultValue_one: '', defaultValue_other: `Before ${name} after`";
    const second = `
      ...options, defaultValue_one: replacement, defaultValue_other() { return 'Ignored'; },
      [defaultValue_other]: 'Not a static property name', ordinal: enabled
    `;
    const third = "'defaultValue_one': `Static`, 'defaultValue_other': 'Other'";
    if (entry === 'function') {
      parser.parseFuncFromString(`
        t('first', 'General', { count: n, defaultValue_plural: 'Legacy', ${first} });
        t('second', 'General', { count: n, ${second} });
        t('third', { count: n, ${third} });
      `);
    } else {
      parser.parseTransFromString(`
        <Trans i18nKey="first" count={n} defaults="General" tOptions={{${first}}} />;
        <Trans i18nKey="second" count={n} tOptions={{${second}}}>General</Trans>;
        <Trans i18nKey="third" count={n} tOptions={{${third}}} />;
      `);
    }

    expect(parser.get()).toEqual({
      en: { translation: {
        first_one: '', first_other: 'General',
        second_one: 'General', second_other: 'General',
        third_one: 'Static', third_other: 'Other',
      } },
    });
  });

  test('does not read plural options from a comment before a non-object argument', () => {
    const parser = new Parser(v4);
    parser.parseFuncFromString("t('msg', /* { count: 2, defaultValue_one: 'Fake' } */ opts);");
    expect(parser.get()).toEqual({ en: { translation: { msg: '' } } });
  });

  test('extracts grouped options objects but not grouped expressions', () => {
    const parser = new Parser(v4);
    parser.parseFuncFromString(`
      t('msg', ((/* options */ { count: 2, defaultValue_one: 'One' })));
      t('dynamic', (/* { count: 2, defaultValue_one: 'Fake' } */ opts));
      t('conditional', ({ count: 2, defaultValue_one: 'Fake' } || opts));
    `);
    expect(parser.get()).toEqual({
      en: { translation: { msg_one: 'One', msg_other: '', dynamic: '', conditional: '' } },
    });
  });
});
