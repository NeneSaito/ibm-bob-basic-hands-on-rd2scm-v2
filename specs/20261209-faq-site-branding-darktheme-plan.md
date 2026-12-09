# 実装計画書: FAQサイトへのBobロゴ・テーマカラー変更・ダークテーマ追加

## 基本情報

* 仕様書: 20261209-faq-site-branding-darktheme-spec.md
* 作成日時: 2026-12-09T09:48:58+09:00
* 更新日時: 2026-12-09T09:50:37+09:00
* 作成者: Bob
* ステータス: Approved

## 変更ファイル一覧

| ファイル | 変更種別 | 変更概要 |
| --- | --- | --- |
| faq-site/bob.svg | 新規 | ルートの `bob.svg` をコピー(ルートのファイルは変更しない) |
| faq-site/index.html | 修正 | ヘッダーにロゴリンクとテーマ切替ボタンを追加、フッター文言を調整 |
| faq-site/style.css | 修正 | CSS変数のライト配色をBob配色に変更、ダーク配色を追加、ヘッダーのレイアウト・グラデーション、ハードコード色の変数化 |
| faq-site/app.js | 修正 | テーマ切替ボタンの制御を追加 |
| specs/20261209-faq-site-branding-darktheme-spec.md | 新規 | 本改修の仕様書(Approved) |

`faq-data.js`、`qa.md`、ルートの `bob.svg`、既存仕様書・既存計画書は変更しない。

## 実装手順

1. `cp bob.svg faq-site/bob.svg` でロゴ画像をコピーする。
2. `index.html` を変更する。
   * `.site-header .container` 内を、左から「ロゴリンク」「タイトル+説明文」「テーマ切替ボタン」の構成にする。
   * ロゴ: `<a class="logo-link" href="https://www.ibm.com/products/bob" target="_blank" rel="noopener noreferrer"><img src="bob.svg" alt="Bob(IBM Bobの製品ページへ)" class="logo"></a>`
   * 切替ボタン: `<button type="button" id="theme-toggle" class="theme-toggle" aria-pressed="false">ダークテーマ</button>`
   * フッター文言を「このFAQは静的なページです。ページの読み込み時に外部サーバーとの通信は行いません。」に変更する。
3. `style.css` を変更する。
   * `:root` のライト配色を仕様どおりに変更する(`--bg: #f4f4f4`、`--text: #262626`、`--border: #e0e0e0` など)。
   * 以下のハードコード色をCSS変数に置き換え、ライト/ダークで切り替える: ホバー背景(`#e5eeff`、`#f0f5ff`)、`code` 背景(`#e8e8e8`)、選択中ボタンの文字色(`#ffffff`)、フォーカスリング(`#ffb000`)。
   * 変数を追加する(例: `--accent-text`、`--hover-bg`、`--code-bg`、`--on-accent`、`--focus`)。
   * `[data-theme="dark"]` で変数を上書きする(値は仕様書の表のとおり)。
   * `.site-header` の背景を `linear-gradient(90deg, #0f62fe, #a56eff)` にする。ヘッダー内は `display:flex` で、ロゴ、テキスト(`flex:1`)、ボタンを並べる。
   * `.logo` は `height: 48px; width: auto`。
   * `.theme-toggle` は、ヘッダー上で視認できるスタイル(白枠+半透明背景など)にし、`aria-pressed="true"` の状態を強調する。
   * 600px以下では `flex-wrap: wrap` で折り返す。
4. `app.js` を変更する。
   * `theme-toggle` ボタンのクリックで、`document.documentElement` の `data-theme="dark"` を付け外しし、`aria-pressed` を更新する。
   * 初期はライト。保存や `prefers-color-scheme` は使用しない。
5. 検証計画に沿って確認する。コントラスト比が不足する場合は、グラデーションの角度・色の割合、または文字位置を調整する(仕様書の範囲内)。

## GUI実装

* 対象コンポーネント: ヘッダー(ロゴリンク、タイトル、テーマ切替ボタン)、および既存の全コンポーネントの配色(検索欄、フィルタボタン、カテゴリ見出し、アコーディオン、`code`、空状態、フッター)
* スタイル: `style.css` に集約。CSS変数 + `[data-theme="dark"]` による上書き。外部CSS・CDN・外部画像は使用しない。
* 状態管理: テーマは `<html>` の `data-theme` 属性と、ボタンの `aria-pressed` で保持する。永続化はしない。
* 画面遷移: ロゴのクリックで外部ページが新しいタブで開く。FAQページ自体は遷移しない。
* レスポンシブ対応: 600px以下でヘッダー内の要素を折り返す。確認幅は 360px / 768px / 1280px。

## テストの追加・更新

自動テストは仕様書で対象外とした。追加・更新なし。

## 検証計画

* `node --check faq-site/app.js` で構文を確認する。
* `grep` で `faq-site/` 内の `http` を検索し、ロゴリンク以外に外部URLがないことを確認する。
* 色のコントラスト比を、スクリプトで計算して確認する(ライト/ダークの本文・補助文字・ボタン、ヘッダー白文字)。
* ブラウザで `faq-site/index.html` を開き、以下を手動確認する。
  * ロゴの表示、リンク先、新しいタブで開くこと
  * トグルによるライト/ダークの切り替え、リロードでライトに戻ること
  * ダークで全要素(検索欄、ボタン、アコーディオン、`code`、空状態、フッター)が読めること
  * 既存機能(検索、絞り込み、開閉、件数表示)の動作
  * Tab / Enter / Space によるキーボード操作とフォーカス表示
  * 幅 360px / 768px / 1280px での表示
* 実施できない確認は、理由とリスクを結果に明記する。

## 移行・ロールバック

`faq-site/` 内の変更のみ。ロールバックは `git checkout` またはファイルの差し戻しで足りる(`faq-site/` は未コミットの場合、バックアップを取らずに戻せないため、変更前に `faq-site/` をコピーしておく)。

## 未解決事項

* なし。ヘッダー白文字のコントラスト調整は、実装時の測定結果に応じて仕様書の範囲内で行う。
