---
status: latest
dateCreated: 2026-09-22
dateModified: 2026-11-25
checklist_provenance: {"body_sha256": "e72125022fe9f5d09f96a905f29ba766f7f52585f7bb95d807d4c8a9222f265a", "fingerprint": "2c73a88346ddbaaa248899162acf320722b32609232a19a8fa325049c7421dbc", "provider": "exe-llm", "source_sha256": {"docs/architecture.md": "7c68551e6df8b55071df64865088b5d0a07688747c64fdcc5379091b84183fcb", "docs/functional-design.md": "240d02f924220b9b7515145f70dd77fb2eb6b319b09e5fed1d449b0c262030df"}, "version": 3}
---

# 開発チェックリスト

生成元docsから抽出した確認項目です。対象外の章は理由を付けて扱ってください。

## 生成時の注意

- docs/functional-design.md に、サイト共通の本文幅・行間・余白尺度を具体値またはトークン名で定義した規約がありません。未記載の物差しは補作していません。
- サイト共通章に求められる、代表ページを同じ画面幅で並べて広い画面と狭い画面で実測比較する規約が入力docsにありません。実在する根拠行を指定できないため項目化していません。

## サイト共通の物差し

- [ ] 画面全体の配色に、水色 `#e8f4fc`、ピンク `#f5c6d0`、アリスブルー `#f0f8ff` を使用している（根拠：docs/functional-design.md:139）
- [ ] 画面背景は水色を基調とし、CSSの `radial-gradient` によるドットパターンを使用している（根拠：docs/functional-design.md:140）
- [ ] 共通ボタンは角丸20pxのパステルカラーとし、影や立体表現に依存しないフラットスタイルにしている（根拠：docs/functional-design.md:141）
- [ ] マスコット画像はアプリのヘッダーでは80px、ランディングページのHeroでは160pxで表示している（根拠：docs/functional-design.md:142）
- [ ] マスコット画像には文書指定のフロートアニメーションを適用し、動きのない表示へ置き換えていない（根拠：docs/functional-design.md:142）
- [ ] 共通ボーダーは `2px solid` の水色と角丸12pxを使用し、類似する独自値を追加していない（根拠：docs/functional-design.md:143）
- [ ] 子どもが操作する画面の主要テキストは、「じっこう」「きょうゆう」のようなひらがな表記にしている（根拠：docs/functional-design.md:144）
- [ ] ランディングページの見出しには、マーカーペン風に見える黄色いハイライト背景を使用している（根拠：docs/functional-design.md:145）
- [ ] ランディングページの特徴カードは、絵文字アイコンと4色のアクセントボーダーを使用している（根拠：docs/functional-design.md:146）
- [ ] ランディングページの特徴カードには、利用者の操作に反応するホバーリフト効果を適用している（根拠：docs/functional-design.md:146）
- [ ] 動きを加えた画面では、OSの `prefers-reduced-motion` 設定に応じてアニメーションを抑制している（根拠：docs/functional-design.md:147）

## A. アーキテクチャ

- [ ] Pythonコードの実行、データ保存、国際化の各処理がサーバーへ依存せず、利用者のブラウザ内で完結している（根拠：docs/architecture.md:68）
- [ ] UIレイヤーは利用者の入力受付とDOM操作を担当し、処理はServiceレイヤー経由で呼び出している（根拠：docs/architecture.md:133）
- [ ] UIレイヤーからlocalStorage、fetch、PyodideなどのDataレイヤーへ直接アクセスしていない（根拠：docs/architecture.md:133）
- [ ] Serviceレイヤーはコード実行、翻訳、エディタ制御などのビジネスロジックを担当している（根拠：docs/architecture.md:134）
- [ ] ServiceレイヤーからDOMを直接操作せず、利用者に見える画面更新はUIレイヤーの責務としている（根拠：docs/architecture.md:134）
- [ ] Dataレイヤーはデータ永続化と外部リソースアクセスだけを担当し、ビジネスロジックを実装していない（根拠：docs/architecture.md:135）
- [ ] コード実行時は `main.js` がエディタから取得したコードを `runner.js` の `runPython(code)` へ渡している（根拠：docs/architecture.md:179）
- [ ] 利用者のPythonコードはPyodideの `runPythonAsync(code)` を使い、ブラウザ内で非同期に実行している（根拠：docs/architecture.md:180）
- [ ] 正常に完了したPythonコードの標準出力は、RunnerからUIへ返して利用者に表示している（根拠：docs/architecture.md:183）
- [ ] Python実行エラーは `runner.js` から `errors.js` へ渡し、i18nで翻訳してからUIへ返している（根拠：docs/architecture.md:188）
- [ ] Python実行エラーの返却情報には行番号を含め、その行をエディタの `highlightError` で強調している（根拠：docs/architecture.md:192）
- [ ] コード共有では `storage.js` でコードをURLハッシュへ変換し、生成した共有URLをClipboard APIへ渡している（根拠：docs/architecture.md:209）
- [ ] 共有URLを開いたときは `storage.js` でコードを復号し、復号後のPythonコードをエディタへ設定している（根拠：docs/architecture.md:217）
- [ ] 表示言語はURLの `?lang=`、localStorageの `preferred-lang`、ブラウザ言語の優先順で決定している（根拠：docs/architecture.md:226）
- [ ] アラビア語、ペルシャ語、ウルドゥー語、ヘブライ語では、文書方向を `dir=rtl` に設定している（根拠：docs/architecture.md:238）
- [ ] ユーザーコードはキー `python-editor-code` でlocalStorageへ保存し、端末単位で永続化している（根拠：docs/architecture.md:332）
- [ ] 利用者が選択した言語はキー `preferred-lang` を使い、localStorageへ端末単位で永続化している（根拠：docs/architecture.md:333）
- [ ] バナーの非表示状態はキー `bookmark-banner-dismissed` を使い、localStorageへ永続化している（根拠：docs/architecture.md:334）
- [ ] 共有コードは `#code=<base64>` 形式のURL Hashに保持し、永続的なサーバーデータとして保存していない（根拠：docs/architecture.md:335）
- [ ] 翻訳データは `/locales/{lang}/*.json` の静的JSONとして配置し、バージョン管理の対象にしている（根拠：docs/architecture.md:336）
- [ ] サンプルコードは `/locales/{lang}/samples.json` の静的JSONとして配置し、バージョン管理している（根拠：docs/architecture.md:337）
- [ ] ユーザーデータはlocalStorageだけに保存し、サーバー側にバックアップを持つ設計へ変更していない（根拠：docs/architecture.md:363）
- [ ] ユーザー自身がコード共有URLを使ってバックアップできるという、サーバー不要の方式を維持している（根拠：docs/architecture.md:363）
- [ ] ユーザーコードはlocalStorageだけに保存し、コードの実行時や保存時にサーバーへ送信していない（根拠：docs/architecture.md:483）
- [ ] 共有URLのBase64表現を暗号化として扱わず、生成には利用者による明示的な共有操作を必須としている（根拠：docs/architecture.md:484）
- [ ] Pyodideで実行するPythonコードから、ブラウザのサンドボックス外にあるファイルシステムへアクセスできない（根拠：docs/architecture.md:468）
- [ ] Pyodideで実行するPythonコードから、ブラウザのサンドボックス外にあるネットワークへアクセスできない（根拠：docs/architecture.md:469）
- [ ] Pyodideで実行するPythonコードから、ブラウザのサンドボックス外にあるOS APIへアクセスできない（根拠：docs/architecture.md:470）
- [ ] EU圏からのアクセスでは、サーバー側の国判定によってGoogle AnalyticsタグをHTMLへ出力していない（根拠：docs/architecture.md:492）
- [ ] GA4では子ども向け設定として `ad_storage: denied` と `ad_personalization: denied` を指定している（根拠：docs/architecture.md:493）
- [ ] GA測定IDは環境変数 `GA_MEASUREMENT_ID` で管理し、未設定時にはGAタグを出力していない（根拠：docs/architecture.md:494）
- [ ] 不正なURL共有パラメータはBase64デコードに失敗しても例外画面を表示せず、サイレントに無視している（根拠：docs/architecture.md:499）
- [ ] 言語選択値を任意のパスとして扱わず、i18nextが持つサポート言語リストによって検証している（根拠：docs/architecture.md:500）
- [ ] Pyodide約50MBの初期ロードより先にUIを表示し、読み込み中も画面の状態を利用者へ示している（根拠：docs/architecture.md:523）
- [ ] Pyodideの準備が完了するまでは実行ボタンを無効にし、初期化完了後に初めて有効化している（根拠：docs/architecture.md:530）
- [ ] 永続化するユーザーデータはコードに限定し、localStorageの5MB以内という容量制限で運用している（根拠：docs/architecture.md:554）
- [ ] ランディングページは検索対象として公開し、アプリ本体 `/app/index.html` は `noindex` にしている（根拠：docs/architecture.md:601）
- [ ] ランディングページの全言語版に、対応する49言語すべてのhreflang相互参照を設けている（根拠：docs/architecture.md:606）
- [ ] ランディングページには、Webアプリケーションであることを示すWebApplicationスキーマのJSON-LDを設けている（根拠：docs/architecture.md:607）
- [ ] ランディングページには、タイトル、説明、画像を含んだOpen Graphメタデータを設けている（根拠：docs/architecture.md:608）
- [ ] 検索制御用の `robots.txt` ではランディングページを許可し、アプリ本体を検索対象から除外している（根拠：docs/architecture.md:617）
- [ ] 対応ブラウザはWebAssemblyとES2020を満たすChrome 80+、Firefox 79+、Safari 14.1+、Edge 80+としている（根拠：docs/architecture.md:657）
- [ ] Pythonの実行環境はPython 3.12を同梱するPyodideとし、ブラウザ内のWASMで動作させている（根拠：docs/architecture.md:11）

## B. 配置・責務分担

- [ ] アプリ本体のHTML、CSS、生成済みバンドルは `app/index.html`、`app/style.css`、`app/dist/bundle.js` に配置している（根拠：docs/architecture.md:304）
- [ ] UI制御のエントリーポイントは `src/main.js`、CodeMirror制御は `src/editor.js` に配置している（根拠：docs/architecture.md:308）
- [ ] Python実行処理は `src/runner.js`、国際化処理は `src/i18n.js` に分離して配置している（根拠：docs/architecture.md:310）
- [ ] エラー翻訳は `src/errors.js`、保存と共有URL処理は `src/storage.js` に分離して配置している（根拠：docs/architecture.md:312）
- [ ] おてほんとして表示するサンプルコードの取得処理は、責務を分離した `src/samples.js` に配置している（根拠：docs/architecture.md:314）
- [ ] 翻訳データは言語別の `locales/{lang}/translation.json` 配下へ配置する構造を維持している（根拠：docs/architecture.md:336）
- [ ] サンプルコードは言語別の `locales/{lang}/samples.json` 配下へ配置する構造を維持している（根拠：docs/architecture.md:337）
- [ ] PyodideのJavaScript、WASM、標準ライブラリなどの配布物は `vendor/pyodide/` 配下へ配置している（根拠：docs/architecture.md:348）
- [ ] ビルド、翻訳検証、スクリーンショット生成に使う開発ツールは `scripts/` 配下へ配置している（根拠：docs/architecture.md:292）
- [ ] 画像と自動生成スクリーンショットは `assets/`、設計文書は `docs/` 配下へ配置している（根拠：docs/architecture.md:293）
- [ ] 日本語ランディングページはルートの `/index.html`、各翻訳版は `/xx/index.html` へ生成している（根拠：docs/architecture.md:265）
- [ ] 全言語で参照するプライバシーページは、ルート直下の `/privacy.html` へ生成している（根拠：docs/architecture.md:268）
- [ ] Playwrightで生成したランディングページ用スクリーンショットは `assets/screenshots/` へ出力している（根拠：docs/architecture.md:269）
- [ ] ランディングページ固有のスタイルはルートの `lp.css`、アプリ固有のスタイルは `app/style.css` に配置している（根拠：docs/functional-design.md:163）
- [ ] 開発用のNode.js静的ファイルサーバーはルートの `server.js` に配置し、他の責務と混在させていない（根拠：docs/functional-design.md:167）
- [ ] マスコットは `assets/snake.png`、OGP画像は `assets/ogp.png` の所定位置に配置している（根拠：docs/functional-design.md:183）

## C. 開発規約

- [ ] ブラウザ向けJavaScriptはES2020以上のESMとして実装し、規模に不要なTypeScriptを追加していない（根拠：docs/architecture.md:10）
- [ ] 開発および静的配信に使用するNode.jsのランタイム要件を、文書指定どおりv22以上に保っている（根拠：docs/architecture.md:9）
- [ ] アプリケーションはVanilla JSを維持し、規模に不要なフロントエンドフレームワークを導入していない（根拠：docs/architecture.md:688）
- [ ] 状態管理はlocalStorageへの直接保存を維持し、単一値のために状態管理ライブラリを導入していない（根拠：docs/architecture.md:689）
- [ ] JavaScriptには独立した型システムを導入せず、モジュール規模に合ったJavaScript構成を維持している（根拠：docs/architecture.md:691）
- [ ] CSSはVanilla CSSで実装し、規模に不要なCSSフレームワークを新たに導入していない（根拠：docs/architecture.md:692）
- [ ] LP生成用テンプレートは独自の `{{var}}` 形式を維持し、別のテンプレートエンジンを導入していない（根拠：docs/architecture.md:693）
- [ ] 教育用途でのプライバシーと構成の単純さを保つため、利用者の認証機能を追加していない（根拠：docs/architecture.md:694）
- [ ] サーバー側のデータ保存が不要な設計を維持し、永続化のためのデータベースを追加していない（根拠：docs/architecture.md:695）
- [ ] JavaScriptソースは `npm run build` でesbuildを通し、`app/dist/bundle.js` を生成している（根拠：docs/architecture.md:272）
- [ ] ランディングページとプライバシーページは `npm run build:lp` でテンプレートと言語データから生成している（根拠：docs/architecture.md:273）
- [ ] 翻訳JSONを変更した場合は `npm run validate:i18n` を実行し、構造とキーの一貫性を検証している（根拠：docs/architecture.md:279）
- [ ] LPの表示確認用スクリーンショットは `npm run screenshots` とPlaywrightを使って生成している（根拠：docs/architecture.md:280）
- [ ] Pyodideはnpm依存へ移さず `vendor` に固定し、低頻度かつ年次程度で更新する方針を維持している（根拠：docs/architecture.md:681）
- [ ] CodeMirror関連パッケージは文書指定の6.x系および各 `^6.x` バージョン管理方針から逸脱していない（根拠：docs/architecture.md:672）
- [ ] i18next本体は `^26.0.1` とし、LanguageDetectorおよびHttpBackendも指定バージョン方針に従っている（根拠：docs/architecture.md:676）
- [ ] esbuildは `^0.27.4` のマイナー自動更新方針を守り、ESM出力を維持している（根拠：docs/architecture.md:679）
- [ ] PlaywrightはdevDependencyの `^1.58.2` とし、テストおよびスクリーンショット用途に限定している（根拠：docs/architecture.md:680）
- [ ] 対応ブラウザが必要とする初回ネットワーク通信で、約50MBのPyodideを取得できる前提を崩していない（根拠：docs/architecture.md:658）
- [ ] 静的ファイルを配信できる任意のHTTPサーバーで稼働し、特定の動的サーバー機能へ依存していない（根拠：docs/architecture.md:660）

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
- [ ] 子ども向けエラーメッセージでは、利用者がその場ですぐ試せる具体的な修正方法も併せて提示している（根拠：docs/functional-design.md:104）
- [ ] エラー説明ではカタカナの専門用語を避け、該当するコード記号そのものを示す表現にしている（根拠：docs/functional-design.md:105）
- [ ] 「おてほん」にはScratchからの移行を意識した11種類のサンプルを、文書に記載された難易度順で用意している（根拠：docs/functional-design.md:110）
- [ ] 各おてほんには、Scratchで学んだ概念とPythonコードとの対応が分かるコメントを付けている（根拠：docs/functional-design.md:122）
- [ ] 既存コードがある状態でおてほんを選んだ場合は、内容を上書きする前に確認ダイアログを表示している（根拠：docs/functional-design.md:123）
- [ ] 「きょうゆう」操作では、現在のコードを `#code=...` 形式のURLハッシュへエンコードしている（根拠：docs/functional-design.md:127）
- [ ] 生成した共有URLは、利用者が別の場所へ貼り付けられるようにクリップボードへコピーしている（根拠：docs/functional-design.md:128）
- [ ] ブックマーク案内は初回訪問時に「ブックマークしておくと、つぎもすぐひらけるよ！」と表示している（根拠：docs/functional-design.md:132）
- [ ] ブックマーク案内の「とじる」操作を行うと、利用者の意思どおりバナーを非表示にしている（根拠：docs/functional-design.md:133）
- [ ] LPのHeroには160pxのマスコット、グラデーション背景、波SVG、アプリのスクリーンショットを配置している（根拠：docs/functional-design.md:40）
- [ ] LPのHeroにあるマスコットには、文書で指定されたフロートアニメーションを適用している（根拠：docs/functional-design.md:40）
- [ ] LPにはインストール不要、ひらがなUI、日本語エラー、自動保存の4つの特徴カードを配置している（根拠：docs/functional-design.md:42）
- [ ] LPのコード例セクションには、実際のPythonコードとその出力を示す3つのデモカードを配置している（根拠：docs/functional-design.md:43）
- [ ] LPには「ひらく、かく、じっこう」の順番で利用方法を案内する3ステップを配置している（根拠：docs/functional-design.md:44）
- [ ] LPにはデータ送信なし、無料、広告なしの3点を、保護者が確認できる安心材料として表示している（根拠：docs/functional-design.md:45）
- [ ] LPのCTAボタンは指定色のオレンジ `#ff8c42` を使用し、パルスアニメーションを適用している（根拠：docs/functional-design.md:46）
- [ ] LPには検索結果用のmeta descriptionを設定し、ページ内容を適切に説明できる状態にしている（根拠：docs/functional-design.md:47）
- [ ] LPにはSNS共有時に使用するOGP画像を設定し、指定された画像が参照される状態にしている（根拠：docs/functional-design.md:47）
- [ ] LPには検索エンジン向けのJSON-LD構造化データを設定し、生成後のHTMLにも含めている（根拠：docs/functional-design.md:47）
- [ ] LPのフェードインスクロールには、利用者の `prefers-reduced-motion` 設定への対応を適用している（根拠：docs/functional-design.md:48）
- [ ] LPのバウンスエフェクトには、利用者の `prefers-reduced-motion` 設定への対応を適用している（根拠：docs/functional-design.md:48）
- [ ] アプリ画面は上下分割のシングルページ構成とし、検索結果へ出さない `noindex` を設定している（根拠：docs/functional-design.md:52）
- [ ] アプリのヘッダーには、80pxのマスコット画像と「Pythonれんしゅうちょう」のタイトルを配置している（根拠：docs/functional-design.md:56）
- [ ] アプリのCodeMirrorコードエディタは、文書で固定された高さ300pxとして表示している（根拠：docs/functional-design.md:59）
- [ ] コードエディタの下には「じっこう」「きょうゆう」「おてほん」の各操作領域を配置している（根拠：docs/functional-design.md:62）
- [ ] 操作領域の下には、`print()` の結果とPythonエラーメッセージを表示する出力エリアを配置している（根拠：docs/functional-design.md:66）
- [ ] 出力エリアより下には、初回訪問時に利用者へ提示するブックマーク案内バナーを配置している（根拠：docs/functional-design.md:69）
