import Parser from '../../../src/parser';
import { cardinal, ordinal } from '../inputs';

describe('JSON v4 plural forms', () => {
  const v4 = { compatibilityJSON: 'v4', func: { list: ['t'] } };

  test('keeps cardinal and ordinal categories separate in a single multilingual scan', () => {
    const parser = new Parser({ ...v4, lngs: ['en', 'ar', 'ja'] });
    parser.set('item', cardinal);
    parser.set('rank', ordinal);
    expect(parser.get()).toEqual({
      en: { translation: {
        item_one: 'One', item_other: 'Other',
        rank_ordinal_one: 'Ordinal one', rank_ordinal_two: 'Ordinal two',
        rank_ordinal_few: 'Ordinal few', rank_ordinal_other: 'Ordinal other',
      } },
      ar: { translation: {
        item_zero: 'General', item_one: 'One', item_two: 'Two', item_few: 'Few', item_many: 'Many', item_other: 'Other',
        rank_ordinal_other: 'Ordinal other',
      } },
      ja: { translation: { item_other: 'Other', rank_ordinal_other: 'Ordinal other' } },
    });
  });

  test.each([false, true])('honors contextFallback: %s with a custom plural separator', (contextFallback) => {
    const parser = new Parser({
      ...v4, contextFallback, contextDefaultValues: ['male', 'female'], pluralSeparator: '--',
    });
    parser.parseFuncFromString(`t('msg', {
      count: n, context: 'male', defaultValue: 'General',
      'defaultValue--other': 'Many }',
      defaultValue_male: 'Male',
      'defaultValue_male--other': 'Not a form default'
    });
    t('dynamic', { count: n, context: who, 'defaultValue--other': 'Dynamic' });`);
    parser.set('noContext', { count: 1, context: null, 'defaultValue--one': 'One' });
    expect(parser.get()).toEqual({
      en: {
        translation: {
          ...(contextFallback ? {
            'msg--one': 'General', 'msg--other': 'Many }',
            'dynamic--one': '', 'dynamic--other': 'Dynamic',
          } : {}),
          'msg_male--one': 'General', 'msg_male--other': 'Many }',
          'dynamic_male--one': '', 'dynamic_male--other': 'Dynamic',
          'dynamic_female--one': '', 'dynamic_female--other': 'Dynamic',
          'noContext--one': 'One', 'noContext--other': '',
        },
      },
    });
  });

  test('matches punctuation in ordinal option names literally', () => {
    const parser = new Parser({ ...v4, pluralSeparator: '}+' });
    parser.parseFuncFromString(`t('rank', {
      count: 2, ordinal: true, 'defaultValue}+ordinal}+two': 'Second'
    });`);
    expect(parser.get()).toEqual({
      en: { translation: {
        'rank}+ordinal}+one': '', 'rank}+ordinal}+two': 'Second',
        'rank}+ordinal}+few': '', 'rank}+ordinal}+other': '',
      } },
    });
  });

  test.each([false, () => false])('does not add plurals without count or when disabled (%p)', (plural) => {
    const parser = new Parser({ ...v4, plural });
    parser.set('disabled', { count: 2, defaultValue_one: 'One', defaultValue: 'Base' });
    const enabled = new Parser(v4);
    enabled.set('noCount', { defaultValue_one: 'One', defaultValue: 'Base' });
    expect(parser.get()).toEqual({ en: { translation: { disabled: 'Base' } } });
    expect(enabled.get()).toEqual({ en: { translation: { noCount: 'Base' } } });
  });
});
