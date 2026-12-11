import { formatEthiopian, toEthiopian, upcomingFeast } from '../utils/ethiopianCalendar';
import { formatTime } from '../utils/format';
import { activeLineIndex, splitLyrics } from '../utils/lyrics';
import { seededRandom, shuffle } from '../utils/random';

describe('Ethiopian calendar', () => {
  it.each([
    ['2026-09-11', { year: 2019, month: 1, day: 1 }], // New Year
    ['2023-09-11', { year: 2015, month: 13, day: 6 }], // leap day
    ['2023-09-12', { year: 2016, month: 1, day: 1 }], // New Year after a leap year
    ['2026-01-19', { year: 2018, month: 5, day: 11 }], // Timket
    ['2026-12-11', { year: 2019, month: 4, day: 2 }],
  ])('%s', (date, expected) => {
    expect(toEthiopian(new Date(`${date}T10:00:00`))).toEqual(expected);
  });

  it('formats in both languages', () => {
    expect(formatEthiopian({ year: 2019, month: 4, day: 2 }, 'en')).toBe('Tahsas 2, 2019');
    expect(formatEthiopian({ year: 2019, month: 4, day: 2 }, 'am')).toBe('ታኅሣሥ 2, 2019');
  });

  it('always places Christmas on January 7', () => {
    for (const year of [2024, 2025, 2026, 2027, 2028]) {
      expect(upcomingFeast(new Date(year, 0, 7))).toMatchObject({ categoryId: 'yelidet_mezmurat', daysLeft: 0 });
    }
  });

  it('counts down to the next feast, or returns null', () => {
    expect(upcomingFeast(new Date(2026, 11, 11))).toMatchObject({ categoryId: 'yebata_mezmur', daysLeft: 1 });
    expect(upcomingFeast(new Date(2026, 3, 1))).toBeNull();
  });
});

describe('helpers', () => {
  it('formats times', () => {
    expect(formatTime(75.9)).toBe('1:15');
    expect(formatTime(NaN)).toBe('0:00');
  });

  it('finds the lyric line being sung', () => {
    const lyrics = [{ timestamp: 2 }, { timestamp: 10 }];
    expect([0, 2, 9.9, 10, 99].map((t) => activeLineIndex(lyrics, t))).toEqual([-1, 0, 0, 1, 1]);
  });

  it('shuffles without losing anything, the same way for the same seed', () => {
    const list = [1, 2, 3, 4, 5, 6, 7, 8];
    const once = shuffle(list, seededRandom(7));
    expect(shuffle(list, seededRandom(7))).toEqual(once);
    expect([...once].sort()).toEqual(list);
    expect(list).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });
});

describe('splitLyrics', () => {
  it('keeps the unsung ትርጉም translation apart from the sung lines', () => {
    const lines = [
      { timestamp: 0, text: 'ጸሊ ኀበ አምላክ' },
      { timestamp: 5, text: 'ዓውደ ዓመት' },
      { timestamp: 10, text: 'ትርጉም ፡- ዓውደ ዓመቱ ይባረክ ዘንድ' },
      { timestamp: 15, text: 'መልአክ ወደ አምላክ ጸልይ' },
    ];
    const { sung, translation } = splitLyrics(lines);
    expect(sung).toEqual(lines.slice(0, 2));
    expect(translation).toEqual(['ዓውደ ዓመቱ ይባረክ ዘንድ', 'መልአክ ወደ አምላክ ጸልይ']);
  });

  it('leaves hymns without a translation alone', () => {
    const lines = [{ timestamp: 0, text: 'ሥላሴን አመስግኑ' }];
    expect(splitLyrics(lines)).toEqual({ sung: lines, translation: [] });
  });
});
