---
status: latest
dateCreated: 2026-09-22
dateModified: 2026-12-28
checklist_provenance: {"body_sha256": "9bed5bcdd6846ca7a605ac647bfa615836454e41d29e09252cd333f16141f16b", "fingerprint": "9db0404b157a6a22813698fdb0cd26b82be8de9714e05e78ccb7fabd5343a3f2", "provider": "exe-llm", "source_sha256": {"docs/architecture.md": "bbc1d74b16c245eed387c6973a47bc1a9b3fa2742666780f02b25c0043ad0e6f", "docs/functional-design.md": "1b1e55a9966dac15d3f5ddf733d5bb5e8cf9cfd6c8866b018bb2f9a7432e0f55"}, "version": 3}
---

# 開発チェックリスト

生成元docsから抽出した確認項目です。対象外の章は理由を付けて扱ってください。

## 生成時の注意

- 児童による実機操作は docs/functional-design.md:220 で未確認とされているため、完了済みの規約としては項目化していません。

## サイト共通の物差し

- [ ] 画面全体の配色は、水色 `#e8f4fc`、ピンク `#f5c6d0`、アリスブルー `#f0f8ff` を基準にしている（根拠：docs/functional-design.md:139）
- [ ] 画面背景は水色を基調とし、CSSの `radial-gradient` によるドットパターンを使用している（根拠：docs/functional-design.md:140）
- [ ] 共通ボタンは角丸20pxのパステルカラーとし、影や立体表現に依存しないフラットスタイルにしている（根拠：docs/functional-design.md:141）
- [ ] マスコット画像はアプリのヘッダーでは80px、ランディングページのHeroでは160pxで表示している（根拠：docs/functional-design.md:142）
- [ ] マスコット画像にはフロートアニメーションを適用し、動きのない表示へ置き換えていない（根拠：docs/functional-design.md:142）
- [ ] 共通ボーダーは `2px solid` の水色と角丸12pxを使用し、類似する独自値を追加していない（根拠：docs/functional-design.md:143）
- [ ] 子どもが操作する画面の主要テキストは、「じっこう」「きょうゆう」のようなひらがな表記にしている（根拠：docs/functional-design.md:144）
- [ ] ランディングページの見出しには、マーカーペン風に見える黄色いハイライト背景を使用している（根拠：docs/functional-design.md:145）
- [ ] ランディングページの特徴カードは、絵文字アイコンと4色のアクセントボーダーを使用している（根拠：docs/functional-design.md:146）
- [ ] ランディングページの特徴カードには、利用者の操作に反応するホバーリフト効果を適用している（根拠：docs/functional-design.md:146）
- [ ] 動きを加えた画面では、OSの `prefers-reduced-motion` 設定に応じてアニメーションを抑制している（根拠：docs/functional-design.md:147）
- [ ] トップの本文幅は最大800px、左右余白は20px、行間は1.7、本文色は `#333` を維持している（根拠：docs/functional-design.md:224）
- [ ] サンプルの横スクロールはコード欄の中だけに限定し、ページ全体を横へはみ出させていない（根拠：docs/functional-design.md:224）
- [ ] マスコットは狭い画面でも画面端を越えず、全体が表示領域内に収まるよう配置している（根拠：docs/functional-design.md:224）
- [ ] 言語メニューは白地、枠 `#b8d8e8`、角丸12px、最小44×44pxの共通仕様を維持している（根拠：docs/functional-design.md:225）
- [ ] 練習用ボタンは高さ44px以上、間隔8px、角丸20pxとし、狭い画面では折り返している（根拠：docs/functional-design.md:225）
- [ ] 練習用ボタンを一列固定にせず、英語表示を含めて画面右端で切れないようにしている（根拠：docs/functional-design.md:225）
- [ ] 320・390・768・1200pxの各幅で、英語と日本語のトップ・練習・プライバシーページを実測確認している（根拠：docs/functional-design.md:226）

## A. アーキテクチャ

- [ ] Pythonコードの実行、データ保存、国際化の各処理がサーバーへ依存せず、利用者のブラウザ内で完結している（根拠：docs/architecture.md:68）
- [ ] UIレイヤーは利用者の入力受付とDOM操作を担当し、処理はServiceレイヤー経由で呼び出している（根拠：docs/architecture.md:133）
- [ ] UIレイヤーからlocalStorage、fetch、PyodideなどのDataレイヤーへ直接アクセスしていない（根拠：docs/architecture.md:133）
- [ ] Serviceレイヤーはコード実行、翻訳、エディタ制御などのビジネスロジックを担当している（根拠：docs/architecture.md:134）
- [ ] ServiceレイヤーからDOMを直接操作せず、利用者に見える画面更新はUIレイヤーの責務としている（根拠：docs/architecture.md:134）
- [ ] Dataレイヤーはデータ永続化と外部リソースアクセスだけを担当し、ビジネスロジックを実装していない（根拠：docs/architecture.md:135）
- [ ] コード実行時は `main.js` がエディタから取得したコードを `runner.js` の `runPython(code)` へ渡している（根拠：docs/architecture.md:179）
- [ ] 利用者のPythonコードはPyodideの `runPythonAsync(code)` を使い、ブラウザ内で非同期に実行している（根拠：docs/architecture.md:180）
- [ ] 正常に完了したPythonコードの標準出力はRunnerからUIへ返し、利用者に見える結果として表示している（根拠：docs/architecture.md:183）
- [ ] Python実行エラーは `runner.js` から `errors.js` へ渡し、i18nで翻訳してからUIへ返している（根拠：docs/architecture.md:188）
- [ ] Python実行エラーの返却情報には行番号を含め、その行をエディタの `highlightError` で強調している（根拠：docs/architecture.md:192）
- [ ] コード共有では `storage.js` でコードをURLハッシュへ変換し、生成した共有URLをClipboard APIへ渡している（根拠：docs/architecture.md:209）
- [ ] 共有URLを開いたときは `storage.js` でコードを復号し、復号後のPythonコードをエディタへ設定している（根拠：docs/architecture.md:217）
- [ ] トップは `Accept-Language` の最大重みを採用し、同率なら先頭を優先して重み0を除外している（根拠：docs/architecture.md:224）
- [ ] トップの自動言語は日本語なら `ja`、その他または指定なしなら `en` としている（根拠：docs/architecture.md:224）
- [ ] 言語を自動選択する応答には `Vary: Accept-Language` と `Content-Language` を付与している（根拠：docs/architecture.md:224）
- [ ] 明示された言語別URLから練習画面へ移動するときは、選択済みの言語をそのまま維持している（根拠：docs/architecture.md:224）
- [ ] 練習画面の言語はURLの `?lang=`、localStorageの `preferred-lang`、サーバーHTML言語の順で決定している（根拠：docs/architecture.md:228）
- [ ] URLにも保存値にも言語がない練習画面では、日本語優先のHTMLなら日本語、その他は英語を使用している（根拠：docs/architecture.md:232）
- [ ] アラビア語、ペルシャ語、ウルドゥー語、ヘブライ語では文書方向を `dir=rtl` に設定している（根拠：docs/architecture.md:240）
- [ ] ユーザーコードはキー `python-editor-code` でlocalStorageへ保存し、端末単位で永続化している（根拠：docs/architecture.md:334）
- [ ] 利用者が選択した言語はキー `preferred-lang` を使い、localStorageへ端末単位で永続化している（根拠：docs/architecture.md:335）
- [ ] バナーの非表示状態はキー `bookmark-banner-dismissed` を使い、localStorageへ永続化している（根拠：docs/architecture.md:336）
- [ ] 共有コードは `#code=<base64>` 形式のURL Hashに保持し、永続的なサーバーデータとして保存していない（根拠：docs/architecture.md:337）
- [ ] 翻訳データは `/locales/{lang}/*.json` の静的JSONとして配置し、バージョン管理の対象にしている（根拠：docs/architecture.md:338）
- [ ] サンプルコードは `/locales/{lang}/samples.json` の静的JSONとして配置し、バージョン管理している（根拠：docs/architecture.md:339）
- [ ] ユーザーデータはlocalStorageだけに保存し、サーバー側にバックアップを持つ設計へ変更していない（根拠：docs/architecture.md:365）
- [ ] ユーザー自身がコード共有URLを使ってバックアップできるという、サーバー不要の方式を維持している（根拠：docs/architecture.md:365）
- [ ] ユーザーコードはlocalStorageだけに保存し、コードの実行時や保存時にサーバーへ送信していない（根拠：docs/architecture.md:485）
- [ ] 共有URLのBase64表現を暗号化として扱わず、生成には利用者による明示的な共有操作を必須としている（根拠：docs/architecture.md:486）
- [ ] Pyodideで実行するPythonコードから、ブラウザのサンドボックス外にあるファイルシステムへアクセスできない（根拠：docs/architecture.md:470）
- [ ] Pyodideで実行するPythonコードから、ブラウザのサンドボックス外にあるネットワークへアクセスできない（根拠：docs/architecture.md:471）
- [ ] Pyodideで実行するPythonコードから、ブラウザのサンドボックス外にあるOS APIへアクセスできない（根拠：docs/architecture.md:472）
- [ ] EU圏からのアクセスでは、サーバー側の国判定によってGoogle AnalyticsタグをHTMLへ出力していない（根拠：docs/architecture.md:494）
- [ ] GA4では子ども向け設定として `ad_storage: denied` と `ad_personalization: denied` を指定している（根拠：docs/architecture.md:495）
- [ ] GA測定IDは環境変数 `GA_MEASUREMENT_ID` で管理し、未設定時にはGAタグを出力していない（根拠：docs/architecture.md:496）
- [ ] 不正なURL共有パラメータはBase64デコードに失敗しても例外画面を表示せず、サイレントに無視している（根拠：docs/architecture.md:501）
- [ ] 言語選択値を任意のパスとして扱わず、i18nextが持つサポート言語リストによって検証している（根拠：docs/architecture.md:502）
- [ ] Pyodide約50MBの初期ロードより先にUIを表示し、読み込み中も準備状態を利用者へ示している（根拠：docs/architecture.md:525）
- [ ] Pyodideの準備が完了するまでは実行ボタンを無効にし、初期化完了後に初めて有効化している（根拠：docs/architecture.md:532）
- [ ] 永続化するユーザーデータはコードに限定し、localStorageの5MB以内という容量制限で運用している（根拠：docs/architecture.md:556）
- [ ] ランディングページは検索対象として公開し、アプリ本体 `/app/index.html` は `noindex` にしている（根拠：docs/architecture.md:607）
- [ ] ランディングページの全言語版に、対応する50言語すべてのhreflang相互参照を設けている（根拠：docs/architecture.md:612）
- [ ] ランディングページにはWebApplicationスキーマのJSON-LDとOpen Graphメタデータを設けている（根拠：docs/architecture.md:613）
- [ ] `robots.txt` は英語ランディングページを許可し、アプリ本体を検索対象から除外している（根拠：docs/architecture.md:623）
- [ ] 対応ブラウザはWebAssemblyとES2020を満たすChrome 80+、Firefox 79+、Safari 14.1+、Edge 80+としている（根拠：docs/architecture.md:663）
- [ ] Pythonの実行環境はPython 3.12を同梱するPyodideとし、ブラウザ内のWASMで動作させている（根拠：docs/architecture.md:11）

## B. 配置・責務分担

- [ ] アプリ本体のHTML、CSS、生成済みバンドルは `app/index.html`、`app/style.css`、`app/dist/bundle.js` に配置している（根拠：docs/architecture.md:306）
- [ ] UI制御のエントリーポイントは `src/main.js`、CodeMirror制御は `src/editor.js` に配置している（根拠：docs/architecture.md:310）
- [ ] Python実行処理は `src/runner.js`、国際化処理は `src/i18n.js` に分離して配置している（根拠：docs/architecture.md:312）
- [ ] エラー翻訳は `src/errors.js`、保存と共有URL処理は `src/storage.js` に分離して配置している（根拠：docs/architecture.md:314）
- [ ] おてほんとして表示するサンプルコードの取得処理は、責務を分離した `src/samples.js` に配置している（根拠：docs/architecture.md:316）
- [ ] 翻訳データとサンプルコードは、50言語分の `locales/{lang}/` 配下へ言語別に配置している（根拠：docs/architecture.md:292）
- [ ] PyodideのJavaScript、WASM、標準ライブラリなどの配布物は `vendor/pyodide/` 配下へ配置している（根拠：docs/architecture.md:350）
- [ ] ビルド、翻訳検証、スクリーンショット生成に使う開発ツールは `scripts/` 配下へ配置している（根拠：docs/architecture.md:294）
- [ ] 画像と自動生成スクリーンショットは `assets/`、設計文書は `docs/` 配下へ配置している（根拠：docs/architecture.md:295）
- [ ] 日本語と英語のランディングページは `/ja/index.html` と `/en/index.html` へ生成している（根拠：docs/architecture.md:267）
- [ ] その他の翻訳版ランディングページは、各言語コードに対応する `/xx/index.html` へ生成している（根拠：docs/architecture.md:269）
- [ ] 全言語で参照するプライバシーページは、ルート直下の `/privacy.html` へ生成している（根拠：docs/architecture.md:270）
- [ ] Playwrightで生成したランディングページ用スクリーンショットは `assets/screenshots/` へ出力している（根拠：docs/architecture.md:271）
- [ ] ランディングページ固有のスタイルはルートの `lp.css`、アプリ固有のスタイルは `app/style.css` に配置している（根拠：docs/functional-design.md:163）
- [ ] 開発用のNode.js静的ファイルサーバーはルートの `server.js` に配置し、他の責務と混在させていない（根拠：docs/functional-design.md:167）
- [ ] マスコットは `assets/snake.png`、OGP画像は `assets/ogp.png` の所定位置に配置している（根拠：docs/functional-design.md:183）

## C. 開発規約

- [ ] ブラウザ向けJavaScriptはES2020以上のESMとして実装し、規模に不要なTypeScriptを追加していない（根拠：docs/architecture.md:10）
- [ ] 開発および静的配信に使用するNode.jsのランタイム要件を、文書指定どおりv22以上に保っている（根拠：docs/architecture.md:9）
- [ ] i18nextは26.x系を使用し、LanguageDetectorとHttpBackendによる50言語の動的ロードを維持している（根拠：docs/architecture.md:19）
- [ ] アプリケーションはVanilla JSを維持し、規模に不要なフロントエンドフレームワークを導入していない（根拠：docs/architecture.md:694）
- [ ] 状態管理はlocalStorageへの直接保存を維持し、単一値のために状態管理ライブラリを導入していない（根拠：docs/architecture.md:695）
- [ ] JavaScriptには独立した型システムを導入せず、モジュール規模に合ったJavaScript構成を維持している（根拠：docs/architecture.md:697）
- [ ] CSSはVanilla CSSで実装し、規模に不要なCSSフレームワークを新たに導入していない（根拠：docs/architecture.md:698）
- [ ] LP生成用テンプレートは独自の `{{var}}` 形式を維持し、別のテンプレートエンジンを導入していない（根拠：docs/architecture.md:699）
- [ ] 教育用途でのプライバシーと構成の単純さを保つため、利用者の認証機能を追加していない（根拠：docs/architecture.md:700）
- [ ] サーバー側のデータ保存が不要な設計を維持し、永続化のためのデータベースを追加していない（根拠：docs/architecture.md:701）
- [ ] JavaScriptソースは `npm run build` でesbuildを通し、`app/dist/bundle.js` を生成している（根拠：docs/architecture.md:274）
- [ ] ランディングページとプライバシーページは `npm run build:lp` で50言語分を生成している（根拠：docs/architecture.md:591）
- [ ] 翻訳JSONを変更した場合は `npm run validate:i18n` を実行し、構造とキーの一貫性を検証している（根拠：docs/architecture.md:592）
- [ ] LPの表示確認用スクリーンショットは `npm run screenshots` とPlaywrightを使って生成している（根拠：docs/architecture.md:593）
- [ ] Pyodideはnpm依存へ移さず `vendor` に固定し、低頻度かつ年次程度で更新する方針を維持している（根拠：docs/architecture.md:687）
- [ ] CodeMirror関連パッケージは文書指定の6.x系および各 `^6.x` バージョン管理方針から逸脱していない（根拠：docs/architecture.md:678）
- [ ] i18next本体は `^26.0.1` とし、LanguageDetectorとHttpBackendも指定バージョン方針に従っている（根拠：docs/architecture.md:682）
- [ ] esbuildは `^0.27.4` のマイナー自動更新方針を守り、ESM出力を維持している（根拠：docs/architecture.md:685）
- [ ] PlaywrightはdevDependencyの `^1.58.2` とし、テストおよびスクリーンショット用途に限定している（根拠：docs/architecture.md:686）
- [ ] 初回ネットワーク通信で約50MBのPyodideを取得できるという対応環境の前提を崩していない（根拠：docs/architecture.md:664）
- [ ] 静的ファイルを配信できる任意のHTTPサーバーで稼働し、特定の動的サーバー機能へ依存していない（根拠：docs/architecture.md:666）
- [ ] 公開サービスはユーザーの `online-python.service` とし、ローカルの3000番だけで待ち受けている（根拠：docs/architecture.md:584）
- [ ] 公開時のHTTPSは独自に新設せず、exe.devにある既存のHTTPS転送経路を使用している（根拠：docs/architecture.md:584）
- [ ] 公開サービスの稼働状態は `systemctl --user status online-python.service` で確認している（根拠：docs/architecture.md:584）
- [ ] 配信する版は `~/.local/share/online-python/current` に固定し、開発中のファイルを配信していない（根拠：docs/architecture.md:584）
- [ ] 配信先にGitの履歴を含めず、利用者からリポジトリ履歴を取得できない構成にしている（根拠：docs/architecture.md:584）
- [ ] 公開版の依存関係とPyodideは、配信先へ重複配置せず本体側の既存ファイルを使用している（根拠：docs/architecture.md:584）
- [ ] 公開サービスのアクセス記録は、従来の `~/online-python/logs` へ継続して追記している（根拠：docs/architecture.md:584）
- [ ] 新しい版はビルドと試験を配信先とは別の場所で完了してから、配信先を切り替えている（根拠：docs/architecture.md:584）
- [ ] 新しい版へ配信先を切り替えた後は、`online-python.service` を再起動して反映している（根拠：docs/architecture.md:584）
- [ ] 試験を実行する場所には本番アクセスログを置かず、試験データと本番記録を分離している（根拠：docs/architecture.md:584）

## D. UX方針

- [ ] CodeMirrorの選択範囲は `EditorView.theme()` を使い、パステルパープル `#a88cd8` で表示している（根拠：docs/functional-design.md:80）
- [ ] Pythonシンタックスハイライトと行番号表示を備えたCodeMirror 6ベースのエディタを使用している（根拠：docs/functional-design.md:77）
- [ ] コード編集の各キーストロークを契機として、現在の内容をlocalStorageへ自動保存している（根拠：docs/functional-design.md:81）
- [ ] 保存済みのユーザーコードがある場合は、利用者が次回アクセスしたときエディタへ自動復元している（根拠：docs/functional-design.md:82）
- [ ] 保存済みコードがない場合は `print("Hello, Python!")` をエディタの初期値として表示している（根拠：docs/functional-design.md:82）
- [ ] Pythonコードの実行中は「じっこうちゅう...」という進行状態を利用者に分かる形で表示している（根拠：docs/functional-design.md:87）
- [ ] Pythonコードの実行中は、多重実行が起きないように実行ボタンを一時的に無効化している（根拠：docs/functional-design.md:87）
- [ ] Pyodideのロード中は「Python環境を読み込み中...」という準備状態を利用者へ表示している（根拠：docs/functional-design.md:88）
- [ ] Pythonの `print()` が生成した標準出力は、ブラウザのアプリ画面にある出力エリアへ表示している（根拠：docs/functional-design.md:89）
- [ ] Pythonの `input()` は `builtins.input` を上書きし、ブラウザの `prompt()` ダイアログへ接続している（根拠：docs/functional-design.md:90）
- [ ] Pythonコード側から `input()` に渡されたプロンプト文字列を、ブラウザのダイアログへそのまま表示している（根拠：docs/functional-design.md:91）
- [ ] `input()` のダイアログがキャンセルされた場合は空文字を返さず、Python側で `EOFError` を発生させている（根拠：docs/functional-design.md:92）
- [ ] 指定された9種類のPythonエラー型を、ひらがな中心で理解できる子ども向け日本語へ翻訳している（根拠：docs/functional-design.md:97）
- [ ] Pythonエラーから取得した行番号は、利用者向けに「○ぎょうめをみてね:」という形式で表示している（根拠：docs/functional-design.md:98）
- [ ] エラー発生行はStateFieldを使い、エディタ上で指定色のピンク `#fde8e8` にハイライトしている（根拠：docs/functional-design.md:99）
- [ ] 元の英語エラーは削除せず、「くわしくみる」の折りたたみ領域から必要に応じて確認できる（根拠：docs/functional-design.md:100）
- [ ] 子ども向けエラーメッセージには漢字を使わず、コード記号と関数名だけを表記上の例外としている（根拠：docs/functional-design.md:102）
- [ ] 子ども向けエラーメッセージでは、カッコなど実際に問題となっている箇所を具体的に指摘している（根拠：docs/functional-design.md:103）
- [ ] 子ども向けエラーメッセージでは、利用者がその場ですぐ試せる具体的な修正方法も提示している（根拠：docs/functional-design.md:104）
- [ ] エラー説明ではカタカナの専門用語を避け、該当するコード記号そのものを示す表現にしている（根拠：docs/functional-design.md:105）
- [ ] 「おてほん」にはScratchからの移行を意識した11種類のサンプルを、文書記載の難易度順で用意している（根拠：docs/functional-design.md:110）
- [ ] 各おてほんには、Scratchで学んだ概念とPythonコードとの対応が分かるコメントを付けている（根拠：docs/functional-design.md:122）
- [ ] 既存コードがある状態でおてほんを選んだ場合は、内容を上書きする前に確認ダイアログを表示している（根拠：docs/functional-design.md:123）
- [ ] 「きょうゆう」操作では、現在のコードを `#code=...` 形式のURLハッシュへエンコードしている（根拠：docs/functional-design.md:127）
- [ ] 生成した共有URLは、利用者が別の場所へ貼り付けられるようにクリップボードへコピーしている（根拠：docs/functional-design.md:128）
- [ ] ブックマーク案内は初回訪問時に「ブックマークしておくと、つぎもすぐひらけるよ！」と表示している（根拠：docs/functional-design.md:132）
- [ ] ブックマーク案内の「とじる」操作を行うと、利用者の意思どおりバナーを非表示にしている（根拠：docs/functional-design.md:133）
- [ ] LPのHeroには160pxのマスコット、グラデーション背景、波SVG、アプリのスクリーンショットを配置している（根拠：docs/functional-design.md:40）
- [ ] LPにはインストール不要、ひらがなUI、日本語エラー、自動保存の4つの特徴カードを配置している（根拠：docs/functional-design.md:42）
- [ ] LPのコード例セクションには、実際のPythonコードとその出力を示す3つのデモカードを配置している（根拠：docs/functional-design.md:43）
- [ ] LPには「ひらく、かく、じっこう」の順番で利用方法を案内する3ステップを配置している（根拠：docs/functional-design.md:44）
- [ ] LPにはデータ送信なし、無料、広告なしの3点を、保護者が確認できる安心材料として表示している（根拠：docs/functional-design.md:45）
- [ ] LPのCTAボタンは指定色のオレンジ `#ff8c42` を使用し、パルスアニメーションを適用している（根拠：docs/functional-design.md:46）
- [ ] LPにはmeta description、OGP画像、JSON-LD構造化データを設定し、生成HTMLにも含めている（根拠：docs/functional-design.md:47）
- [ ] LPのフェードインスクロールとバウンス効果は、`prefers-reduced-motion` 設定に対応している（根拠：docs/functional-design.md:48）
- [ ] アプリ画面は上下分割のシングルページ構成とし、検索結果へ出さない `noindex` を設定している（根拠：docs/functional-design.md:52）
- [ ] アプリのヘッダーには80pxのマスコット画像と「Pythonれんしゅうちょう」のタイトルを配置している（根拠：docs/functional-design.md:56）
- [ ] アプリのCodeMirrorコードエディタは、文書で固定された高さ300pxとして表示している（根拠：docs/functional-design.md:59）
- [ ] コードエディタの下には「じっこう」「きょうゆう」「おてほん」の各操作領域を配置している（根拠：docs/functional-design.md:62）
- [ ] 操作領域の下には、`print()` の結果とPythonエラーメッセージを表示する出力エリアを配置している（根拠：docs/functional-design.md:66）
- [ ] 出力エリアより下には、初回訪問時に利用者へ提示するブックマーク案内バナーを配置している（根拠：docs/functional-design.md:69）
- [ ] 初回トップ表示はブラウザの第一希望が日本語なら日本語、それ以外や不明なら英語にしている（根拠：docs/functional-design.md:196）
- [ ] トップの開始ボタンは日本語で「今すぐ試す」、英語で「Try it now」と読める表示にしている（根拠：docs/functional-design.md:196）
- [ ] 利用者が表示言語を選び直しても、エディタへの入力内容と実行結果を消去せず保持している（根拠：docs/functional-design.md:196）
- [ ] トップとプライバシーページはURLによる明示指定を最優先し、OS設定や位置情報を直接参照していない（根拠：docs/functional-design.md:212）
- [ ] 言語別のトップとプライバシーページは、追加後の規定どおり50言語すべてを維持している（根拠：docs/functional-design.md:212）
- [ ] 練習画面を直接開いた場合は、URL言語、保存した選択、サーバー判定言語の順で使用している（根拠：docs/functional-design.md:213）
- [ ] 言語の選択値はメニューで利用者が変更したときだけ保存し、自動判定だけでは保存していない（根拠：docs/functional-design.md:213）
- [ ] 質問送信の設定が存在しない環境では、押しても利用できない質問送信ボタンを表示していない（根拠：docs/functional-design.md:214）
- [ ] サーバーは初回応答から該当言語を返し、開始ボタンから同じ言語の練習画面へ遷移させている（根拠：docs/functional-design.md:218）
- [ ] 言語変更の対象は画面表示とお手本一覧に限定し、入力内容や実行結果を上書きしていない（根拠：docs/functional-design.md:219）
- [ ] ブラウザ試験ではアプリの起動、コード実行、言語変更、再読込までの一連の動作を確認している（根拠：docs/functional-design.md:220）
