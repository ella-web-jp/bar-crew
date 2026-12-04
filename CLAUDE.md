# CLAUDE.md

BAR CREW（大阪・東心斎橋 玉屋町 GALAXYII 5F）公式ホームページ。静的サイト（HTML / CSS / JS、ビルドなし）。

## 方針

- 制作者はスマホ（iPhone / Safari）中心で確認する。スマホ表示を最優先にする。
- 配色はブラック・チャコール・シルバー基調。シャンパンゴールド（`--gold`）は差し色のみ。ネオンや過剰な発光は使わない。
- キャッチコピー「夜を楽しむ。人とつながる。」「JOIN OUR CREW.」「楽しいを、仕事に。」は変更しない。
- 給与・待遇・定休日など、未提供の情報を作らない。未確定の箇所は `<span class="tbd">要確認</span>` を付ける。
- 料金は掲載しない。架空のスタッフ写真・口コミは作らない。
- ロゴ（`images/logo.png`）のデザイン・色・縦横比は変えない。
- 問い合わせ・応募の導線は公式LINEに集約する（URLは `js/main.js` の `CONFIG.lineUrl`）。

## 実装メモ

- スクロール連動の処理は `js/main.js` の `frame()` 1つのループにまとめている。追加するときもここに入れ、`transform` / `opacity` だけを更新する。
- `prefers-reduced-motion` 対応は `css/style.css` 末尾のメディアクエリと、`main.js` の `RM` 判定。
- 横スクロールを出さないため `main{overflow-x:clip}` にしている。
- 確認：`npm run dev` → http://localhost:5173 （幅390px と 1440px の両方で確認する）

## しないこと

- ユーザーの指示なしに Netlify へデプロイしない。
