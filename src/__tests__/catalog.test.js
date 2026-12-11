import { allSongs, categories, getSong, getSongs, isPlayable, searchSongs } from '../data/catalog';

describe('catalog', () => {
  it('has every hymn, each with a unique id', () => {
    const listed = categories.flatMap((c) => c.subcategories.flatMap((s) => s.songs));
    expect(new Set(listed.map((song) => song.id)).size).toBe(listed.length);
    expect(allSongs).toHaveLength(listed.length);
  });

  it('knows the real length of every recording', () => {
    for (const song of allSongs.filter(isPlayable)) expect(song.duration).toBeGreaterThan(0);
  });

  it('ignores ids that no longer exist', () => {
    expect(getSong(999999)).toBeNull();
    expect(getSongs([1, 999999])).toEqual([getSong(1)]);
  });

  it('only highlights lyrics whose timings fit the recording', () => {
    for (const song of allSongs.filter((s) => s.lyricsSynced)) {
      expect(song.lyrics.at(-1).timestamp).toBeLessThan(song.duration);
    }
  });
});

describe('search', () => {
  it('finds a hymn by its exact title first', () => {
    expect(searchSongs('ኃይልየ ሥላሴ')[0].id).toBe(1);
  });

  it('treats letters that sound alike as the same', () => {
    expect(searchSongs('ሀይልየ ስላሴ')[0].id).toBe(1);
  });

  it('finds a hymn typed in Latin letters', () => {
    expect(searchSongs('hayle yeslase').map((s) => s.id)).toContain(1);
  });

  it('forgives different Latin spellings', () => {
    expect(searchSongs('selassie').map((s) => s.title).join()).toContain('ሥላሴ');
  });

  it('finds a hymn by words in its lyrics', () => {
    expect(searchSongs('እቀጠቅጥ ከይሴ').map((s) => s.id)).toContain(1);
  });

  it('returns nothing for blank or unknown text', () => {
    expect(searchSongs('   ')).toEqual([]);
    expect(searchSongs('zzzzqq')).toEqual([]);
  });
});
