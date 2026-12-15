/* 章データの登録窓口。
 * 各章のファイルは IKIMONO.registerChapter({...}) を呼ぶだけでよい。
 * ES Modules を使わないのは、ビルドなしで GitHub Pages にそのまま置けるようにするため。 */
'use strict';
window.IKIMONO = (function () {
  const chapters = new Map();
  const CERTAINTY = ['established', 'likely', 'debated', 'guess'];

  function isNonEmptyString(v) { return typeof v === 'string' && v.trim().length > 0; }

  // 章データを最低限検査する。データは自前のファイルだが、壊れた章で画面全体が止まらないようにする
  function validateChapter(ch) {
    const errors = [];
    if (!ch || typeof ch !== 'object') return ['章データがオブジェクトではない'];
    if (!/^[a-z][a-z0-9-]*$/.test(ch.id || '')) errors.push('id は英小文字・数字・ハイフンのみ');
    if (!isNonEmptyString(ch.title)) errors.push('title がない');
    if (!/^#[0-9a-fA-F]{6}$/.test(ch.theme || '')) errors.push('theme は #RRGGBB 形式の色');
    if (!Array.isArray(ch.scenes) || ch.scenes.length === 0) errors.push('scenes が空');
    (ch.scenes || []).forEach((s, i) => {
      const at = `scenes[${i}]`;
      if (!isNonEmptyString(s.title)) errors.push(`${at}.title がない`);
      if (!Number.isFinite(s.ma)) errors.push(`${at}.ma が数値でない`);
      if (s.image && !/^assets\/[a-z0-9\-\/]+\.svg$/.test(s.image)) errors.push(`${at}.image は assets/ 以下の .svg のみ`);
      if (!Array.isArray(s.points) || s.points.length === 0) errors.push(`${at}.points が空`);
      (s.points || []).forEach((p, j) => {
        if (!isNonEmptyString(p.text)) errors.push(`${at}.points[${j}].text がない`);
        if (!CERTAINTY.includes(p.certainty)) errors.push(`${at}.points[${j}].certainty が不正: ${p.certainty}`);
      });
      (s.sources || []).forEach((src, j) => {
        let ok = false;
        try { ok = new URL(src.url).protocol === 'https:'; } catch (_) { ok = false; }
        if (!ok) errors.push(`${at}.sources[${j}].url は https のURLのみ`);
      });
    });
    return errors;
  }

  return {
    CERTAINTY,
    periods: [],
    chapters,
    validateChapter,
    registerChapter(ch) {
      const errors = validateChapter(ch);
      if (errors.length) {
        console.error(`章 "${ch && ch.id}" を登録できない:\n- ` + errors.join('\n- '));
        return false;
      }
      chapters.set(ch.id, Object.freeze(ch));
      return true;
    }
  };
})();
