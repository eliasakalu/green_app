// Usage: npm run hymns:sync           validate + measure recordings (needs ffprobe)
//        npm run hymns:check          validate only
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { DATA_DIR, loadSeedData } = require('./hymn-data');

const checkOnly = process.argv.includes('--check');
const META_FILE = path.join(DATA_DIR, 'hymnMeta.generated.json');
const errors = [];
const warnings = [];
const meta = checkOnly ? JSON.parse(fs.readFileSync(META_FILE, 'utf8')) : {};

const measure = (file) =>
  Number(
    execFileSync('ffprobe', [
      '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file,
    ]).toString()
  );

const seen = { song: new Set(), sub: new Set(), audio: new Map() };
const usedAudio = new Set();

for (const category of loadSeedData().categories) {
  if (!fs.existsSync(category.image)) errors.push(`category ${category.id}: image missing`);

  for (const sub of category.subcategories) {
    if (seen.sub.has(sub.id)) errors.push(`duplicate subcategory id ${sub.id}`);
    seen.sub.add(sub.id);

    for (const song of sub.songs ?? []) {
      const label = `#${song.id} ${song.title}`;
      if (typeof song.id !== 'number') errors.push(`${label}: id must be a number`);
      if (seen.song.has(song.id)) errors.push(`${label}: duplicate id`);
      seen.song.add(song.id);
      if (song.genre !== sub.name) {
        warnings.push(`${label}: genre "${song.genre}" but listed under "${sub.name}" (${category.id})`);
      }
      if (!fs.existsSync(song.cover_url)) errors.push(`${label}: cover missing`);

      if (!song.audio_url) {
        warnings.push(`${label}: no recording, shown as lyrics only`);
        continue;
      }
      if (!fs.existsSync(song.audio_url)) {
        errors.push(`${label}: audio file missing ${song.audio_url}`);
        continue;
      }

      const file = path.basename(song.audio_url);
      usedAudio.add(file);
      if (seen.audio.has(file)) warnings.push(`${label}: same recording as ${seen.audio.get(file)}`);
      else seen.audio.set(file, label);

      if (!checkOnly) {
        meta[song.id] = {
          duration: Math.round(measure(song.audio_url) * 10) / 10,
          // Romanised file name, so hymns can be searched from a Latin keyboard.
          latin: file.replace(/\.opus$/, '').replace(/_edited|_fixed/g, '').replace(/_/g, ' '),
        };
      } else if (!meta[song.id]) {
        errors.push(`${label}: not measured yet, run "npm run hymns:sync"`);
        continue;
      }

      // The "ትርጉም" translation at the end is never sung, so it has no timing.
      const lines = song.lyrics ?? [];
      const translationAt = lines.findIndex((line) => /^\s*ትርጉም/.test(line.text));
      const times = (translationAt > 0 ? lines.slice(0, translationAt) : lines).map((line) => line.timestamp);
      if (times.some((t, i) => i > 0 && t < times[i - 1])) {
        warnings.push(`${label}: lyric timestamps out of order (no highlighting)`);
      } else if (times.length && times.at(-1) >= meta[song.id].duration) {
        warnings.push(
          `${label}: last lyric at ${times.at(-1)}s but recording is ${meta[song.id].duration}s (no highlighting)`
        );
      } else if (times.length > 1) {
        // 0, 10, 20…: typed in by hand before anyone listened. Short hymns count
        // only when the step is a round 5 to 20 s, because 0 and 19 can be real.
        const step = times[1] - times[0];
        const evenly = times.every((t, i) => t === i * step);
        if (evenly && (times.length > 3 || (step % 5 === 0 && step <= 20))) {
          warnings.push(`${label}: evenly spaced timestamps (every ${step}s), probably a placeholder`);
        }
      }
    }
  }
}

for (const file of fs.readdirSync(path.join(DATA_DIR, '../assets/music'))) {
  if (file.endsWith('.opus') && !usedAudio.has(file)) warnings.push(`unused recording ${file}`);
}

warnings.forEach((w) => console.log('warning  ', w));
errors.forEach((e) => console.error('ERROR    ', e));
console.log(`\n${seen.song.size} hymns, ${errors.length} errors, ${warnings.length} warnings`);
if (errors.length) process.exit(1);
if (!checkOnly) fs.writeFileSync(META_FILE, JSON.stringify(meta, null, 1) + '\n');
