# 章の追加手順

例として石炭紀(`carboniferous`)の章を足す場合を書く。

## 1. 章のデータを作る

`js/chapters/carboniferous.js` を作り、`IKIMONO.registerChapter()` を呼ぶ。`js/chapters/devonian.js` を写して書き換えるのが早い。

```js
'use strict';
IKIMONO.registerChapter({
  id: 'carboniferous',            // 英小文字・数字・ハイフン。js/periods.js の chapter と同じにする
  title: '巨大昆虫と両生類の時代', // 章の見出し
  theme: '#67A599',               // 見出しの色(#RRGGBB)。紀の色を使うと年表とそろう
  intro: '章の最初に出す2〜3文の紹介。',
  scenes: [
    {
      id: 'start',                 // 章の中で重複しない名前
      title: '場面の見出し',
      ma: 358.86,                  // 何百万年前か。紀の範囲内にし、場面は古い順に並べる
      image: 'assets/carboniferous/xxx.svg', // 任意。assets/ 以下の .svg のみ
      imageAlt: '画像の説明',      // 任意。省くと「(見出し)の図」になる
      lead: '場面の要点を1文で。',
      points: [
        { certainty: 'established', text: 'ほぼ合意のある事実' },
        { certainty: 'likely',      text: '有力だが異論もある説' },
        { certainty: 'debated',     text: '決着していない話' },
        { certainty: 'guess',       text: '作り手の推測。推測だと本文にも書く' }
      ],
      sources: [
        { label: '出典の名前', url: 'https://...' } // https のみ
      ]
    }
  ]
});
```

## 2. 紀の一覧につなぐ

`js/periods.js` の該当する紀の `chapter` を `null` から章の id に変える。

```js
{ id: 'carboniferous', name: '石炭紀', ..., chapter: 'carboniferous' },
```

## 3. index.html で読み込む

`js/chapters/devonian.js` の行の下に足す。`app.js` より前に置く。

```html
<script src="js/chapters/carboniferous.js"></script>
```

## 4. 検査する

```sh
node scripts/validate-chapters.mjs
```

読み込み忘れ、範囲外の年代、存在しない画像などがあれば理由を表示して失敗する。

## 内容を書くときの決めごと

- 一つの記述に一つの目印を付ける。迷ったら弱いほう(定説より有力、有力より諸説あり)を選ぶ。
- 数字(年代・体長など)は出典で確かめたものだけを書き、出典を `sources` に足す。
- 発見年や「最古の〜」は新しい発見で変わりやすいので、「いまのところ」「(20XX年発表)」を添える。
- 作り手の推測は `guess` にし、本文にも推測であると書く。
- 文体は「だ・である調」にする。
- 1章は6〜10場面ていどに収め、数分で読める長さにする。
