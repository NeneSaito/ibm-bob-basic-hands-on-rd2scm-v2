# 実装計画書: FAQサイトのBobブランド化とダークテーマ追加

## 基本情報

* 仕様書: 20261209-bob-branding-dark-theme-spec.md
* 作成日時: 2026-12-09T15:07:44+09:00
* 更新日時: 2026-12-09T15:09:47+09:00
* 作成者: Bob
* ステータス: Approved

## 変更ファイル一覧

| ファイル | 変更種別 | 変更概要 |
| ------------ | ------------ | ---- |
| site/bob.svg | 新規 | リポジトリ直下の `bob.svg` をそのままコピーする |
| site/index.html | 修正 | ヘッダーを「ロゴリンク + タイトル/サブタイトル + テーマ切替ボタン」の構成に変更する |
| site/style.css | 修正 | ライトの配色変更、ダーク用のCSS変数追加、ヘッダーのレイアウト変更、ボタンのスタイル追加 |
| site/script.js | 修正 | テーマ切替の処理を追加する(FAQのデータ・描画ロジックは変更しない) |

変更しないファイル: `qa.md`、リポジトリ直下の `bob.svg`、既存の仕様書・実装計画書

## 実装手順

1. 変更前の `site/script.js`、`site/style.css`、`site/index.html` を `/tmp` にバックアップし、`cp bob.svg site/bob.svg` でロゴをコピーする。
2. `site/index.html` のヘッダーを変更する。
   * `.container` の中に `.header-inner` を置き、ロゴ用の `<a class="logo-link">`、タイトル用の `.header-text`(既存の `h1` と `.subtitle`)、テーマ切替用の `<button id="theme-toggle">` を並べる。
   * `<a>` に `href="https://www.ibm.com/products/bob"`、`target="_blank"`、`rel="noopener noreferrer"` を設定する。
   * `<img src="bob.svg" alt="Bob 製品ページ" width="56" height="56">` を `<a>` の中に置く。
   * ボタンは `type="button"`、`aria-pressed="false"`、初期ラベル「ダークテーマ」とする。
3. `site/style.css` の配色変数を整理する。
   * `:root`(ライト)を仕様書の配色に変更する: `--bg: #f4f4f4`、`--surface: #ffffff`、`--text: #262626`、`--muted: #525252`、`--border: #e0e0e0`、`--accent: #0f62fe`、`--accent-purple: #a56eff`。
   * ハードコードされている色(`.faq-question:hover` の `#e8e8e8`、`.faq-answer code` の `#e8e8e8`)を変数化する(`--hover`、`--code-bg`)。
   * `[data-theme="dark"]` で変数を上書きする: `--bg: #161616`、`--surface: #262626`、`--text: #f4f4f4`、`--muted: #c6c6c6`、`--border: #525252`、`--hover`、`--code-bg` はダーク用の値(実装時にコントラストを確認して決定)。
   * ダークでフォーカスリングが見えるよう、`--focus` 変数を追加する(ライトは `#0043ce`、ダークは明るい青または白系)。
   * `.site-header` の背景を `linear-gradient(to right, #0f62fe, #a56eff)` に変更する。
   * 紫の装飾を適用する: `.icon` の矢印、`.faq-category h2` の縦線。
   * 操作要素の境界のコントラスト(検索ボックスの枠線、タブの枠線)を確認し、不足する場合は `--border-strong` 変数を追加して使う。
4. ヘッダーのレイアウトを `site/style.css` に追加する。
   * `.header-inner` は `display: flex; align-items: center; gap: 16px; flex-wrap: wrap;`。
   * `.header-text` は `flex: 1 1 auto; min-width: 0`。テーマ切替ボタンは `margin-left: auto`。
   * `.logo-link img` は `display: block`。
   * テーマ切替ボタンは背景 `#262626`、文字 `#ffffff`、枠線 `#ffffff` 系で、ホバーとフォーカスの表示を付ける。
5. `site/script.js` にテーマ切替を追加する。
   * 既存の `searchEl` などの取得の近くで `#theme-toggle` を取得する。
   * `applyTheme(theme)` を追加する。`document.documentElement.setAttribute('data-theme', theme)`、ボタンの `textContent`(「ダークテーマ」/「ライトテーマ」)、`aria-pressed` を更新する。
   * ボタンの `click` で現在値を反転して `applyTheme` を呼ぶ。
   * 初期化で `applyTheme('light')` を呼ぶ。保存はしない。
   * `render()` / `renderTabs()` は呼ばず、検索語・選択中のカテゴリ・開閉状態を維持する。
6. ヘッダーのコントラストを計算で確認し、必要なら調整する。
   * グラデーション上のサブタイトル(通常サイズの白文字)の位置の背景色を計算し、4.5:1 に満たない場合は、グラデーションの停止位置を調整する(例: 青を左側 `0%〜40%` 程度まで保ち、右側に向けて紫にする)。
   * タイトル(大きい文字)は 3:1 を基準とする。
7. 検証を行う(下記の検証計画)。

## GUI実装

* 対象コンポーネント:
  * ヘッダー: `site/index.html` の `.site-header` 内(`.header-inner`、`.logo-link`、`.header-text`、`#theme-toggle`)
  * 全体の配色: `site/style.css` のCSS変数
* スタイル:
  * ライト/ダークとも、色はCSS変数で管理し、`[data-theme="dark"]` で上書きする
  * ヘッダーのグラデーションはライト・ダークで共通
* 状態管理:
  * テーマの状態は `<html data-theme>` と、ボタンのラベル・`aria-pressed` に持たせる(保存しない)
  * 既存の `state` と `openIds` には触れない
* 画面遷移:
  * ロゴのクリックで新しいタブを開く(このページは遷移しない)
  * テーマ切替はページ遷移なし
* レスポンシブ対応:
  * ヘッダーは `flex-wrap: wrap` で、狭い幅ではタイトルとボタンが折り返す
  * ロゴは固定サイズ(約56px)で縮まないようにする(`flex: none`)
  * 幅320px、375px、1280pxで横スクロールがないことを確認する

## テストの追加・更新

* テストフレームワークは存在せず、既存のテストもない。自動テストの追加は行わない(仕様書の確認方法に従い、手動確認と簡易チェックを行う)。

## 検証計画

1. 構文確認: `node --check site/script.js`
2. 既存機能への影響確認: `FAQ` データと描画ロジックを変更していないことを、`git diff site/script.js` で追加行のみであることを確認して判断する。
3. 属性確認: `grep` で `site/index.html` のリンク属性(`href`、`target`、`rel`、`alt`)を確認する。
4. コントラスト計算: スクリプトで以下を計算し、結果を報告する。
   * ライト: 文字/背景、補助文字/背景、補助文字/カード、選択中タブ(白/`#0f62fe`)、ヘッダー(白/グラデーション上の複数点)、コード文字/コード背景
   * ダーク: 文字/背景、補助文字/背景、補助文字/カード、枠線/背景(3:1)、選択中タブ、コード文字/コード背景
5. 手動確認(ブラウザで `site/index.html` を開く):
   * ロゴの表示とリンク、新しいタブで開くこと
   * ライト/ダークの切替、ボタンのラベルと `aria-pressed`
   * 検索語入力、カテゴリ選択、回答を開いた状態でテーマを切り替えても維持されること
   * 空状態の表示(ダークでも読めること)
   * キーボード操作(Tabでロゴ、ボタン、検索、タブ、質問に移動できる、フォーカスリングが両テーマで見える)
   * 幅375px / 1280pxの表示、横スクロールなし
   * コンソールエラーなし、外部通信なし(ネットワークタブ)
6. 手動確認ができない項目(実機スマホ、ブラウザの目視)は、実施できなかった旨と残るリスクを最終報告に明記する。

## 移行・ロールバック

* 変更は `site/` 内の3ファイル修正と1ファイル追加のみ。Gitで差分を戻す、または `site/bob.svg` を削除すれば元に戻せる。
* データや設定の移行はない。

## 未解決事項

* ダークテーマの各色(`--hover`、`--code-bg`、`--focus`、`--border-strong`)の最終値は、コントラストの計算結果を見て決定する。
* ヘッダーのグラデーションの停止位置は、サブタイトルのコントラスト計算の結果で調整する場合がある。
* `bob.svg` の白い顔と薄灰の部分が、グラデーション上で見えにくい場合の対応(今回は `bob.svg` を編集しない方針のため、背景側で調整する)は、実装後の目視で判断する。
