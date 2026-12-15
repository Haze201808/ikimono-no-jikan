/* 画面の組み立て。章の中身は js/chapters/ のデータだけで決まり、ここには章ごとの分岐を書かない。
 * 文字はすべて textContent で入れ、innerHTML は使わない(データに記号が混ざっても HTML として解釈させないため)。 */
'use strict';
(function () {
  const { periods, chapters } = IKIMONO;
  const main = document.getElementById('main');
  const timeline = document.getElementById('timeline');

  const CERTAINTY_LABEL = { established: '定説', likely: '有力', debated: '諸説あり', guess: '推測' };

  // 小さな要素生成ヘルパー。属性は許可したものだけを設定する
  function el(tag, opts = {}, children = []) {
    const node = document.createElement(tag);
    if (opts.className) node.className = opts.className;
    if (opts.text != null) node.textContent = String(opts.text);
    // CSP で inline style 属性は禁止しているので、CSSOM 経由で設定する
    if (opts.style) for (const [k, v] of Object.entries(opts.style)) node.style.setProperty(k, String(v));
    if (opts.attrs) {
      for (const [k, v] of Object.entries(opts.attrs)) {
        if (!/^(href|src|alt|aria-[a-z]+|role|title|target|rel|tabindex|data-[a-z]+|loading|width|height)$/.test(k)) continue;
        node.setAttribute(k, String(v));
      }
    }
    for (const c of children) if (c) node.appendChild(c);
    return node;
  }

  // 何百万年前(Ma)を「約4億1962万年前」の形にする
  function formatMa(ma) {
    if (!Number.isFinite(ma) || ma < 0) return '';
    if (ma === 0) return '現在';
    const man = Math.round(ma * 100); // 万年単位
    const oku = Math.floor(man / 10000), rest = man % 10000;
    if (oku === 0) return `約${rest}万年前`;
    return rest === 0 ? `約${oku}億年前` : `約${oku}億${rest}万年前`;
  }

  // URLの #devonian/3 を { chapterId, scene } に読む。想定外の形は無視してトップへ
  function parseHash() {
    const m = /^#([a-z][a-z0-9-]*)(?:\/(\d{1,3}))?$/.exec(location.hash);
    if (!m || !chapters.has(m[1])) return null;
    const ch = chapters.get(m[1]);
    const idx = m[2] ? Math.min(Math.max(parseInt(m[2], 10) - 1, 0), ch.scenes.length - 1) : 0;
    return { chapter: ch, scene: idx };
  }

  function renderTimeline(activeId) {
    timeline.replaceChildren();
    for (const p of periods) {
      const ready = p.chapter && chapters.has(p.chapter);
      const label = el('span', { className: 'tl-name', text: p.name });
      const age = el('span', { className: 'tl-age', text: String(p.start) });
      const style = { 'flex-grow': (p.start - p.end).toFixed(2), '--c': p.color };
      let node;
      if (ready) {
        node = el('a', { className: 'tl-item ready', style, attrs: { href: `#${p.chapter}` } }, [label, age]);
        if (p.id === activeId) node.setAttribute('aria-current', 'page');
      } else {
        node = el('span', { className: 'tl-item', style, attrs: { title: `${p.name}(準備中)` } }, [label, age]);
      }
      timeline.appendChild(node);
    }
  }

  function renderHome() {
    renderTimeline(null);
    const list = el('ul', { className: 'chapter-list' });
    for (const p of periods) {
      const ready = p.chapter && chapters.has(p.chapter);
      const ch = ready ? chapters.get(p.chapter) : null;
      const inner = [
        el('span', { className: 'cl-period', text: p.name }),
        el('span', { className: 'cl-title', text: ch ? ch.title : '準備中' }),
        el('span', { className: 'cl-age', text: `${formatMa(p.start)}〜${formatMa(p.end)}` })
      ];
      const item = ready
        ? el('a', { className: 'cl-card ready', style: { '--c': p.color }, attrs: { href: `#${p.chapter}` } }, inner)
        : el('div', { className: 'cl-card', style: { '--c': p.color } }, inner);
      list.appendChild(el('li', {}, [item]));
    }
    main.replaceChildren(el('h1', { className: 'home-title', text: '章をえらぶ' }), list);
    document.title = '生き物の時間';
  }

  function renderChapter(ch, sceneIdx) {
    const period = periods.find(p => p.chapter === ch.id);
    renderTimeline(period && period.id);
    const scene = ch.scenes[sceneIdx];
    const span = period ? `${formatMa(period.start)}〜${formatMa(period.end)}` : '';

    const hero = el('section', { className: 'hero', style: { '--c': ch.theme } }, [
      el('p', { className: 'hero-period', text: period ? period.name : '' }),
      el('h1', { className: 'hero-title', text: ch.title }),
      el('p', { className: 'hero-span', text: span }),
      el('p', { className: 'hero-intro', text: ch.intro || '' })
    ]);

    // 紀の中での位置を示す物差し。左が古い
    const ruler = el('div', { className: 'ruler', attrs: { role: 'group', 'aria-label': `${period ? period.name : ''}の中の位置` } });
    if (period) {
      const len = period.start - period.end;
      ch.scenes.forEach((s, i) => {
        const left = ((period.start - s.ma) / len) * 100;
        const tick = el('a', {
          className: 'ruler-tick' + (i === sceneIdx ? ' current' : ''),
          style: { left: `${left.toFixed(2)}%` },
          attrs: { href: `#${ch.id}/${i + 1}`, title: `${s.title}(${formatMa(s.ma)})`, 'aria-label': `場面${i + 1} ${s.title}` }
        });
        if (i === sceneIdx) tick.setAttribute('aria-current', 'step');
        ruler.appendChild(tick);
      });
      ruler.appendChild(el('span', { className: 'ruler-start', text: formatMa(period.start) }));
      ruler.appendChild(el('span', { className: 'ruler-end', text: formatMa(period.end) }));
    }

    const points = el('ul', { className: 'points' });
    for (const pt of scene.points) {
      points.appendChild(el('li', {}, [
        el('span', { className: `tag tag-${pt.certainty}`, text: CERTAINTY_LABEL[pt.certainty] }),
        el('span', { text: pt.text })
      ]));
    }

    const sources = (scene.sources || []).length
      ? el('details', { className: 'sources' }, [
          el('summary', { text: '出典' }),
          el('ul', {}, scene.sources.map(s => el('li', {}, [
            el('a', { text: s.label, attrs: { href: s.url, target: '_blank', rel: 'noopener noreferrer' } })
          ])))
        ])
      : null;

    const figure = scene.image
      ? el('figure', { className: 'scene-figure' }, [el('img', { attrs: { src: scene.image, alt: scene.imageAlt || `${scene.title}の図`, width: 400, height: 240 } })])
      : null;

    const card = el('article', { className: 'scene', attrs: { 'aria-live': 'polite' } }, [
      figure,
      el('div', { className: 'scene-body' }, [
        el('p', { className: 'scene-meta', text: `場面 ${sceneIdx + 1} / ${ch.scenes.length} ・ ${formatMa(scene.ma)}` }),
        el('h2', { className: 'scene-title', text: scene.title }),
        el('p', { className: 'scene-lead', text: scene.lead || '' }),
        points,
        sources
      ])
    ]);

    const prev = sceneIdx > 0
      ? el('a', { className: 'nav-btn', text: '← 前へ', attrs: { href: `#${ch.id}/${sceneIdx}` } })
      : el('span', { className: 'nav-btn disabled', text: '← 前へ' });
    let next;
    if (sceneIdx < ch.scenes.length - 1) {
      next = el('a', { className: 'nav-btn primary', text: '次へ →', attrs: { href: `#${ch.id}/${sceneIdx + 2}` } });
    } else {
      const pi = periods.indexOf(period);
      const following = periods.slice(pi + 1).find(p => p.chapter && chapters.has(p.chapter));
      next = following
        ? el('a', { className: 'nav-btn primary', text: `${following.name}の章へ →`, attrs: { href: `#${following.chapter}` } })
        : el('span', { className: 'nav-btn disabled', text: '次の章は準備中' });
    }
    const nav = el('nav', { className: 'scene-nav', attrs: { 'aria-label': '場面の移動' } }, [prev, el('span', { className: 'nav-hint', text: '← → キーでも移動できる' }), next]);

    main.replaceChildren(hero, ruler, card, nav);
    document.title = `${period ? period.name : ''} ${ch.title} — 生き物の時間`;
  }

  function route() {
    const r = parseHash();
    if (r) renderChapter(r.chapter, r.scene); else renderHome();
    window.scrollTo({ top: 0 });
  }

  document.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const r = parseHash();
    if (!r) return;
    if (e.key === 'ArrowRight' && r.scene < r.chapter.scenes.length - 1) location.hash = `#${r.chapter.id}/${r.scene + 2}`;
    if (e.key === 'ArrowLeft' && r.scene > 0) location.hash = `#${r.chapter.id}/${r.scene}`;
  });
  window.addEventListener('hashchange', route);
  route();
})();
