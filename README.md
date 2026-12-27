# BAR CREW 公式ホームページ

大阪・東心斎橋（玉屋町 GALAXYII 5F）のバー「BAR CREW」の公式ホームページです。
目的は店舗の認知度向上とスタッフ求人の強化で、問い合わせ・応募は公式LINEに集約しています。

> 現在は制作中（本番未公開）です。Netlify へのデプロイはまだ行っていません。

---

## 起動方法

ビルド作業は不要です。次のどちらかの方法でローカルサーバーを起動して確認します。

### 方法1：Node.js（推奨）

```bash
npm run dev
```

ブラウザで http://localhost:5173 を開きます。
初回は `serve` が自動でダウンロードされます。`npm install` は必要ありません。

### 方法2：Python

```bash
python3 -m http.server 5173
```

ブラウザで http://localhost:5173 を開きます。

> `index.html` をダブルクリックして直接開くこともできます。ただし Google マップの埋め込みなど一部の挙動を正しく確認するため、ローカルサーバー経由での確認をおすすめします。

---

## 技術構成

| 項目 | 内容 |
| --- | --- |
| マークアップ | HTML（1ページ構成） |
| スタイル | CSS（`css/style.css`）。プリプロセッサなし |
| スクリプト | JavaScript（`js/main.js`）。ライブラリ・フレームワークなし |
| フォント | Google Fonts（Cormorant Garamond／Zen Kaku Gothic New）を CDN で読み込み |
| 画像 | WebP（写真）／PNG（ロゴ・透過） |
| 依存パッケージ | なし（ローカル確認用に `serve` を npx で一時利用するのみ） |
| 想定デプロイ先 | Netlify（静的サイトとしてそのまま公開可能） |

### アニメーションの仕組み

すべて CSS と素の JavaScript で実装しています（GSAP などは不使用）。

- **ファーストビュー**：光のライン → 上下の黒幕が開く → 写真が浮かぶ → ロゴがタイトルのように出現 → キャッチコピーが1文字ずつ表示
- **写真のシネマティックな切り替え**：4枚を約5.6秒ごとに、光の縁を伴うワイプで切り替え
- **光の粒子・ライン**：`<canvas>` に描画。スマホでは粒子数を減らし、ファーストビュー通過後は描画停止
- **スクロール連動**：1つの `requestAnimationFrame` ループで `transform` / `opacity` / `clip-path` のみ更新
  - ファーストビューが額縁状に縮む画面遷移、パララックス、写真ズーム、マーキー、RECRUIT の大見出し、GALLERY の横スクロール（PC）、プログレスバー
- **表示トリガー**：`IntersectionObserver` でマスク・スライド・1文字ずつの表示を発火
- **`prefers-reduced-motion`**：動きを減らす設定の端末では、演出を止めて静止表示

---

## ディレクトリ構成

```
bar-crew/
├── index.html          # ページ本体（SEO・構造化データを含む）
├── favicon.ico         # ブラウザのタブのアイコン（ロゴを黒い正方形に配置）
├── css/
│   └── style.css       # すべてのスタイル
├── js/
│   └── main.js         # 演出・LINEリンク・地図・ギャラリーなどの処理
├── images/
│   ├── logo.png        # CREW ロゴ（黒背景のみ透過。デザイン・色・比率は元のまま）
│   ├── interior.webp   # 店内全体（ファーストビュー／ABOUT）
│   ├── sofa.webp       # チェスターフィールドソファ（ファーストビュー／全画面写真）
│   ├── booth.webp      # ボックス席（ファーストビュー／ABOUT／GALLERY）
│   ├── darts.webp      # ダーツ（ファーストビュー／SPACE）
│   ├── shisha.webp     # シーシャのフレーバー棚（SPACE）※ファーストビューでは不使用
│   ├── entrance.webp   # エントランス（ACCESS）※料金ボードが映らないようトリミング
│   ├── crew-bar.webp   # スタッフ3人（OUR CREW メイン）
│   ├── crew-street.webp # スタッフ2人・屋外（OUR CREW サブ）
│   ├── crew-night.webp # スタッフ2人・夜の街の後ろ姿（OUR CREW サブ）
│   ├── d-chandelier.webp  # 以下 GALLERY 用のディテール写真
│   ├── d-sconce.webp
│   ├── d-dartsboard.webp
│   ├── d-hookah.webp
│   ├── og.jpg          # SNS シェア用画像（1200×630、ロゴ＋店内）
│   ├── apple-touch-icon.png # iPhone のホーム画面アイコン（180×180）
│   └── icon-512.png    # 高解像度アイコン（512×512）
├── CLAUDE.md           # Claude Code 向けの作業メモ
├── package.json        # ローカル起動用スクリプト
├── .editorconfig
├── .gitignore
└── README.md
```

---

## 後から設定する項目

### 公式LINE の URL（設定済み）

公式LINE は `https://lin.ee/zTn7iLL` です。ページ内のすべての LINE ボタン（`.js-line`）に設定しています。

- `index.html` の各ボタンの `href` に直接書いてあるので、JavaScript が動かなくてもリンクします。
- `js/main.js` の `CONFIG.lineUrl` も同じ URL です。URL を変えるときは、この2か所（`index.html` は5か所）を揃えて変えてください。
- スマホでは同じタブで開き、LINE アプリに切り替わります。PC では別タブで友だち追加画面が開きます。

### 公開URL・シェア設定（設定済み）

- 公開URL `https://bar-crew.netlify.app/` を `canonical`・`og:url`・構造化データに設定しています。独自ドメインに移すときは、`index.html` の `bar-crew.netlify.app` をすべて置き換えてください。
- SNS シェア用画像は `images/og.jpg`、アイコンは `favicon.ico`・`images/apple-touch-icon.png`・`images/icon-512.png` です。

### 未確定の情報

公開ページには「要確認」「文章は仮」などの注釈を表示していません。

- ACCESS の定休日：未確定のため、項目ごと非表示にしています。確定したら `index.html` の ACCESS の表（`dl.tb`）に `<div><dt>定休日</dt><dd>…</dd></div>` を追加してください。
- 募集要項は「給与・待遇：詳細はお問い合わせください。」として公式LINEへ案内する形にしています。
- 未確定の箇所を仮で載せるときは `<span class="tbd">要確認</span>` が使えますが、公開ページには残さないでください。

---

## 注意事項

- **料金は掲載しない方針**です（エントランス写真も料金ボードが入らないようトリミング済み）。
- 店内写真のうち、**アーティストのグッズが写っている2枚は権利確認が必要なため未使用**です。
- Google マップは、Claude のプレビュー画面では表示されません（通常のブラウザ・本番環境では表示されます）。
- Google マップ（ACCESS）は遅延読み込みです。ACCESS に近づいた時点で iframe を読み込みます。目的地は `js/main.js` の `CONFIG.mapQuery`（住所）で、「経路を調べる」「Googleマップ」ボタンにも同じ住所を使っています。
- 英語の大見出し（About / Space / Gallery / Our Crew / FAQ / Access）は必ず1行で表示されるよう、枠の幅に合わせて文字サイズを自動調整しています（`css/style.css` の `.sh .en` と `--r`）。見出しの単語を変えたときは `--r`（文字幅÷文字サイズ）を見直してください。
- スタッフ写真・口コミは掲載していません（架空のものは作成しない方針）。
- FAQ はアコーディオンで、開閉の高さアニメーションは `js/main.js` の「FAQ：アコーディオン」で制御しています（JavaScript が無効でも開閉できます）。
- OUR CREW のスタッフ写真は、位置情報などのメタデータを除いた WebP に変換して使用しています。
