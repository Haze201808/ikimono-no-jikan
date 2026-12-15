// 章データの検査。ブラウザで開く前に、壊れたデータや年代の食い違いを見つける。
// 使い方: node scripts/validate-chapters.mjs
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const logs = [];

// ブラウザの window の代わり。console.error は登録失敗の検出に使う
const context = vm.createContext({
  console: { error: (m) => logs.push(m), log: () => {}, warn: () => {} },
  URL
});
context.window = context;
const run = (rel) => vm.runInContext(readFileSync(join(root, rel), 'utf8'), context, { filename: rel });

run('js/registry.js');
context.IKIMONO = context.window.IKIMONO;
run('js/periods.js');
const chapterFiles = readdirSync(join(root, 'js/chapters')).filter(f => f.endsWith('.js')).sort();
for (const f of chapterFiles) run(`js/chapters/${f}`);
errors.push(...logs);

const { periods, chapters } = context.IKIMONO;

// 紀の一覧: 古い順に隙間なく並んでいるか
periods.forEach((p, i) => {
  if (!(p.start > p.end)) errors.push(`${p.id}: start は end より大きいこと`);
  if (!/^#[0-9A-Fa-f]{6}$/.test(p.color)) errors.push(`${p.id}: color が #RRGGBB でない`);
  const next = periods[i + 1];
  if (next && next.start !== p.end) errors.push(`${p.id} の end(${p.end}) と ${next.id} の start(${next.start}) が合わない`);
  if (p.chapter && !chapters.has(p.chapter)) errors.push(`${p.id}: chapter "${p.chapter}" が登録されていない`);
});

// index.html が全章のファイルを読み込んでいるか
const html = readFileSync(join(root, 'index.html'), 'utf8');
for (const f of chapterFiles) {
  if (!html.includes(`src="js/chapters/${f}"`)) errors.push(`index.html が js/chapters/${f} を読み込んでいない`);
}

for (const [id, ch] of chapters) {
  const period = periods.find(p => p.chapter === id);
  if (!period) { errors.push(`章 ${id} がどの紀にも結びついていない`); continue; }
  ch.scenes.forEach((s, i) => {
    if (s.ma > period.start || s.ma < period.end) errors.push(`${id} scenes[${i}] の ma(${s.ma}) が ${period.name} の範囲外`);
    if (i > 0 && s.ma > ch.scenes[i - 1].ma) errors.push(`${id} scenes[${i}] が前の場面より古い(場面は古い順に並べる)`);
    if (s.image && !existsSync(join(root, s.image))) errors.push(`${id} scenes[${i}] の画像 ${s.image} がない`);
  });
  const ids = ch.scenes.map(s => s.id);
  if (new Set(ids).size !== ids.length) errors.push(`${id}: 場面の id が重複している`);
}

if (errors.length) {
  console.error('検査に失敗した:\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log(`OK: ${chapters.size} 章、${periods.length} 紀`);
