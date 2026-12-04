# 実装計画書: FAQサイトのBobテーマ適用とダークテーマ追加

## 基本情報

* 仕様書: 20261204-faq-theme-spec.md
* 作成日時: 2026-12-04T11:05:12+09:00
* 更新日時: 2026-12-04T11:06:30+09:00
* 作成者: Bob
* ステータス: Approved

## 変更ファイル一覧

| ファイル         | 変更種別 | 変更概要 |
| ------------ | ---- | ---- |
| index.html | 修正 | ロゴを `<a>` でリンク化し `alt` を設定。ヘッダーにテーマ切替ボタンを追加。`<head>` に、保存済みテーマを描画前に適用する最小限のインラインスクリプトを追加 |
| style.css | 修正 | 配色のCSS変数をライト新配色に変更。ダーク用変数(`[data-theme="dark"]`)を追加。グラデーションを帯・見出し線・選択中ボタンに適用。トグルボタンとロゴリンクのスタイルを追加 |
| script.js | 修正 | テーマ切替ボタンのクリック処理、`aria-pressed` の更新、`localStorage` への保存(例外安全)を追加 |

`faq-data.js`、`qa.md`、`bob.svg` は変更しない。既存のFAQ機能(検索・絞り込み・アコーディオン)のコードは変更しない。

## 実装手順

1. `index.html` を修正する
   * `<head>` の `<link rel="stylesheet">` より前に、インラインスクリプトを追加する。`localStorage.getItem("faq-theme")` が `"dark"` のときだけ `document.documentElement.setAttribute("data-theme", "dark")` を実行する。`try/catch` で囲み、例外時は何もしない。
   * ヘッダーの `<img class="logo">` を `<a class="logo-link" href="https://www.ibm.com/products/bob">` で囲み、`alt="Bob(IBM Bob 製品ページを開く)"` を設定する。`target` は指定しない。
   * ヘッダー右側に `<button id="theme-toggle" class="theme-toggle" type="button" aria-pressed="false">ダークテーマ</button>` を追加する。
2. `style.css` を修正する
   * `:root` の変数をライト新配色(`--bg: #f4f4f4`、`--surface: #ffffff`、`--border: #e0e0e0`、`--text: #262626`、`--muted: #525252`)に変更する。
   * グラデーション用の変数を追加する(`--accent`、`--accent-end`、`--accent-gradient: linear-gradient(90deg, #0f62fe, #a56eff)`、`--accent-gradient-strong: linear-gradient(90deg, #0f62fe, #8a3ffc)`)。`--focus` を追加し、ライトは `#0f62fe` とする。`--accent-soft` は、ボタンのホバー背景用にライト・ダークそれぞれで調整する。
   * `[data-theme="dark"]` で、背景 `#161616`、サーフェス `#262626`、枠線 `#393939`、文字 `#f4f4f4`、補助文字 `#c6c6c6`、`--focus: #78a9ff` を定義する。
   * 面にあたる要素の背景を整理する。検索欄、カテゴリボタン、`.faq-item` は `--surface`、ヘッダーとフッターはページ背景に合わせて `--surface` とする。`code` は両テーマで枠線と区別できる背景にする。
   * ヘッダー上端に4pxの帯を追加する(`.site-header::before` または `border-top` 相当で、`--accent-gradient` を使用)。
   * `.category-title` の下線をグラデーションにする(`border-image` または `::after` で実装)。
   * `.category-button[aria-pressed="true"]` の背景を `--accent-gradient-strong` に変更し、文字色は白にする。
   * `:focus-visible` のアウトライン色を `--focus` にする。
   * `.header-inner` は既存のflexを維持し、`.theme-toggle` に `margin-left: auto` を設定して右寄せにする。スマホ幅ではロゴ・タイトル・ボタンが収まるよう `flex-wrap` を設定する。
   * `.theme-toggle` のスタイルを追加する(枠線、背景 `--surface`、`aria-pressed="true"` のときに状態が分かる見た目)。
   * `.logo-link` はインライン要素のロゴをブロック化し、サイズを維持する。
3. `script.js` を修正する
   * 既存の即時関数内に、テーマ切替の処理を追加する。
     * 現在のテーマは `document.documentElement.getAttribute("data-theme") === "dark"` で判定する。
     * ボタンの `aria-pressed` を現在の状態に合わせる(読み込み時と切替時)。
     * クリックでテーマを切り替え、`data-theme` 属性を設定または削除し、`localStorage.setItem("faq-theme", ...)` で保存する。保存は `try/catch` で囲む。
   * 既存の検索・絞り込み・アコーディオンのコードは変更しない。
4. 検証計画に従って確認し、結果を報告する。

## GUI実装

* 対象コンポーネント: ヘッダー(`index.html` の `.site-header`)内のロゴリンク、テーマ切替ボタン。配色は全コンポーネント(検索欄、カテゴリボタン、FAQ項目、`code`、空状態、フッター)にCSS変数経由で反映する。
* スタイル: `style.css` に集約。外部CSS・外部フォント・CDNは使用しない。
* 状態管理: `<html>` の `data-theme` 属性と、`localStorage` のキー `faq-theme`(`light` / `dark`)。保存値が `dark` 以外の場合はライトとする。ボタンの状態は `aria-pressed` で表す。
* 画面遷移: ロゴのクリックでIBM Bobの製品ページへ遷移(同じタブ)。それ以外の遷移はなし。
* レスポンシブ対応: 既存の `@media (max-width: 600px)` を維持する。ヘッダーは `flex-wrap` でボタンが折り返せるようにし、375px幅ではみ出さないことを確認する。

## テストの追加・更新

* 自動テストフレームワークは導入しない(ビルドなしの方針のため)。
* 検証時に、Nodeによるコントラスト比の計算と、利用可能であればヘッドレスブラウザでの確認を行う(テストファイルは追加しない)。

## 検証計画

1. `node --check script.js` で構文エラーがないこと
2. `grep innerHTML script.js` が0件であること
3. `index.html` で、ロゴのリンク先が `https://www.ibm.com/products/bob`、`alt` が設定されていること、`target` 指定がないことを `grep` で確認
4. 主要な色の組み合わせのコントラスト比を計算して確認(文字/背景、補助文字/背景、白文字/選択中ボタン、フォーカス色/背景)
5. 利用可能であればヘッドレスブラウザ、なければ手動で `index.html` を開き、以下を確認
   * 初期表示がライトであること。ヘッダー上端の帯、見出し線、選択中ボタンのグラデーション
   * トグルでダークに切り替わり、再読み込み後も保持されること。ライトへ戻して再読み込みするとライトであること
   * ライト・ダークそれぞれでの各要素の見た目、フォーカス表示、ダーク背景上のロゴの視認性
   * 検索、カテゴリ絞り込み、空状態、アコーディオン開閉の回帰確認
   * PC幅とスマホ幅(約375px)での表示
   * コンソールエラーなし(`localStorage` が使えない場合も含む)
6. 検証できなかった項目は最終報告で明示する

## 移行・ロールバック

* 変更は `index.html`、`style.css`、`script.js` の3ファイルのみ。ロールバックはgit revertまたはこれらのファイルを変更前に戻すことで可能。
* データ移行なし。`localStorage` の `faq-theme` キーはブラウザ側に残るが、ロールバック後は参照されない。

## 未解決事項

* ダーク背景上のロゴの視認性は、実装後の目視確認で判断する。問題があれば報告して相談する。
* ブラウザでの自動確認手段(ヘッドレスブラウザ)の有無は実装時に確認する。
