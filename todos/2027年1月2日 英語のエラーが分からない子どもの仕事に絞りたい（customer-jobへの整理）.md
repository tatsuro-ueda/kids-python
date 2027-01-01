---
status: in-progress
format: rough-dev
devStage: closing
priority: normal
scheduled: 2027-01-02T10:00:00.000+09:00
dateCreated: 2027-01-02T10:00:00.000+09:00
dateModified: 2027-01-02T10:00:00.000+09:00
doneWhen: docs/customer-job.md が「英語のエラーが分からない」Job 1つで100行以下になり、test/error-messages.test.js が全言語のエラー文の有無と訳し忘れを検査して、その結果を本人に見せた
tags:
  - task
  - handoff
---

# 2027年1月2日 英語のエラーが分からない子どもの仕事に絞りたい（customer-jobへの整理）

> 状態：実装済み・作業用ブランチにコミット済み
> 次のゲート：（ユーザー）main へ入れる（PR を作ってマージする）か決める

## 0) Handoff

### 依頼の原文

「全体的にシンプルにして」→「まずはjtbd」→「シンプルなjobにして検証しやすくする。エラーメッセージが英語でわからない、というもの」→「custumer-jobに」

### 期待する挙動

JTBD 文書が「英語のエラーが出て手が止まった子どもが、自分の言葉で何がおきたか・どう直すかを読み、自分で直してもう一度動かせる」の1つに絞られ、その Job が満たされているかをテストで確かめられる。

### 既知の原因・観測事実

- `docs/customer-problems.md` は596行・10章。同じ主張が3・4・7・8・9章で繰り返される。10章の言語展開は `docs/i18n-problems.md`・`docs/multilingual-market-analysis.md` と重複。
- `src/errors.js` は英語エラー24種を `error.*` キーで訳す。テストは無い。
- SM番号は `docs/marketing-problems.md` 32–36行・`docs/seo-tracking.md` 7–12行が参照。

### 対象ファイル・対象repo

online-python：`docs/customer-problems.md`→`docs/customer-job.md`、`CLAUDE.md:12`、`docs/functional-design.md:188`、新規 `test/error-messages.test.js`。

### 実装時の注意

画面と `src/errors.js` の挙動は変えない。訳の不足が見つかっても勝手に直さず、本人に見せて聞く。

### 推奨テスト・確認

`npm test`、`wc -l docs/customer-job.md`、参照の grep。

### 参考ノート・資料

計画：`/home/exedev/.claude/plans/binary-bubbling-clarke.md`。添付なし。

### 最初の行動

（AIエージェント）Spec を固める（docs/customer-problems.md を docs/customer-job.md へ移し、5節・100行以下に書き直す）

## 概要

- When: 2027年1月2日
- Where: online-python の docs とテスト
- Who: 本人（Feelさん）と AI
- What: JTBD を「英語のエラーが分からない」1つに絞り、customer-job.md に改名し、エラー文のテストを足す
- Why: Job が広すぎて「できたか」を確かめられない。1つに絞れば検証でき、あとで画面・コードを削る物差しになる

## Spec

### 決定事項

- 要件変更: あり（文書上の Job を絞る）。画面・実行の挙動は変えない。
- ファイル名を `docs/customer-job.md` にし、5節（Job と誰／もがきの瞬間 SM4・SM5／できたの確かめ方／代替品との違い／Job の外＝他の SM は番号と1行で残す）・100行以下にする。
- `test/error-messages.test.js` で、基準A：全言語に `error.*` と `app.errorUnknown` がある、基準B：英語以外は英語と同じ文でない、基準C：代表エラーが正しいキーに振り分けられる、を確かめる。

### 却下案

なし

### 未決事項

なし

### 完了条件

- [x] docs/customer-job.md が「英語のエラーが分からない」Job 1つで100行以下になり、test/error-messages.test.js が全言語のエラー文の有無と訳し忘れを検査して、その結果を本人に見せた

### 検証

- 検証方式: `hybrid`
- 検証コマンド: `npm test`、`wc -l docs/customer-job.md`、`grep -rn "customer-problems\|SM[0-9]\|Switch Timeline" docs/ CLAUDE.md`
- 手動確認: 本人が `docs/customer-job.md` の冒頭の Job の1文と「できた」の確かめ方を読む。
- 成功条件: 上の完了条件。
- 試す: 1言語の `error.nameNotDefined` を消すと基準Aが落ちることを見る（確認後に戻す）。
- 別の目: テストの追加だけで道具は変えないため省く。
- 再実行ルール: 実装中は新しいテストだけを回し、固めたあとに `npm test` 全体を1回回す。コードを変えたら再実行する。
- 未実施時の扱い: 完了処理を止め、未確認の内容を残す。

### 設計レビュー

- 原本 checklist: `docs/development-checklist.md`
- レビュー結果: 通過（2027-01-02。B・C章を開き、docs改名とテスト追加だけで処理・配置を変えないことを確認）
- 未通過時の扱い: 実装へ進まず Spec または Discussion へ戻す

#### サイト共通の物差し

- [x] 背景が指定配色とドット柄から外れないか？（根拠：docs/functional-design.md:139）: 該当なし（画面の見た目は変えない）
- [x] ボタンと枠の角丸・色・太さが崩れないか？（根拠：docs/functional-design.md:141）: 該当なし（画面の見た目は変えない）
- [x] マスコットの表示寸法や動きが変わらないか？（根拠：docs/functional-design.md:142）: 該当なし（画面の見た目は変えない）
- [x] 子ども向け操作語が漢字表記にならないか？（根拠：docs/functional-design.md:144）: 該当なし（画面の見た目は変えない）
- [x] LP見出しと特徴カードの装飾が失われないか？（根拠：docs/functional-design.md:145）: 該当なし（画面の見た目は変えない）
- [x] 特徴カードのホバー反応が失われないか？（根拠：docs/functional-design.md:146）: 該当なし（画面の見た目は変えない）
- [x] 動きを減らすOS設定が無視されないか？（根拠：docs/functional-design.md:147）: 該当なし（画面の見た目は変えない）
- [x] 本文幅や余白、行間、本文色が崩れないか？（根拠：docs/functional-design.md:224）: 該当なし（画面の見た目は変えない）
- [x] 狭い画面でマスコットが見切れないか？（根拠：docs/functional-design.md:224）: 該当なし（画面の見た目は変えない）
- [x] コード欄の横スクロールがページ全体に広がらないか？（根拠：docs/functional-design.md:224）: 該当なし（画面の見た目は変えない）
- [x] 言語メニューの外観と44px操作域が崩れないか？（根拠：docs/functional-design.md:225）: 該当なし（画面の見た目は変えない）
- [x] 練習用ボタンが狭幅や英語で切れないか？（根拠：docs/functional-design.md:225）: 該当なし（画面の見た目は変えない）
- [x] 指定幅・言語・各ページの確認が抜けないか？（根拠：docs/functional-design.md:226）: 該当なし（画面の見た目は変えない）

#### A. アーキテクチャ

- [x] UIがServiceを通らず処理を抱えていないか？（根拠：docs/architecture.md:133）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] UIからData層へ直接アクセスしていないか？（根拠：docs/architecture.md:133）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 実行や翻訳の制御がService層から漏れないか？（根拠：docs/architecture.md:134）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] Service層がDOMを直接操作していないか？（根拠：docs/architecture.md:134）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] Data層にビジネスロジックが入っていないか？（根拠：docs/architecture.md:135）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 画面のコードがRunnerまで届くか？（根拠：docs/architecture.md:179）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] Pythonコードがブラウザ外で実行されないか？（根拠：docs/architecture.md:180）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 正常終了時の標準出力が画面に出るか？（根拠：docs/architecture.md:183）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] Pythonエラーが利用言語で表示されるか？（根拠：docs/architecture.md:188）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] エラー行が正しく強調表示されるか？（根拠：docs/architecture.md:192）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 共有操作でコード入りURLをコピーできるか？（根拠：docs/architecture.md:209）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 共有URLのコードがエディタへ復元されるか？（根拠：docs/architecture.md:217）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 言語の指定がないときも英語で開くか？（根拠：docs/architecture.md:224）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] トップの言語判定で重みと順序を誤らないか？（根拠：docs/architecture.md:224）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 自動言語応答でキャッシュが言語混在しないか？（根拠：docs/architecture.md:224）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 言語別URLから練習画面へ言語を引き継ぐか？（根拠：docs/architecture.md:224）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 練習画面の言語優先順位が崩れないか？（根拠：docs/architecture.md:228）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] ar・fa・ur・heが右書きで表示されるか？（根拠：docs/architecture.md:240）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 編集コードがpython-editor-codeへ残るか？（根拠：docs/architecture.md:334）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 選択言語がpreferred-langへ残るか？（根拠：docs/architecture.md:335）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 閉じたバナーが再表示されないか？（根拠：docs/architecture.md:336）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 共有コードがサーバーへ永続保存されないか？（根拠：docs/architecture.md:337）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] サンプルも言語別の静的JSONで配っているか？（根拠：docs/architecture.md:339）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 翻訳を静的JSONとして配っているか？（根拠：docs/architecture.md:338）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 利用者の保存先がlocalStorage以外に増えていないか？（根拠：docs/architecture.md:365）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 共有URLでコードを自己バックアップできるか？（根拠：docs/architecture.md:365）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 保存対象がコードだけで5MBを超えないか？（根拠：docs/architecture.md:556）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 実行・保存コードがサーバーへ送られないか？（根拠：docs/architecture.md:485）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 明示操作なしに共有URLを生成しないか？（根拠：docs/architecture.md:486）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 実行中のPythonが外部へ通信できないか？（根拠：docs/architecture.md:471）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] Pythonがブラウザの外のOSを操作できないか？（根拠：docs/architecture.md:472）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] Pythonからブラウザ外へアクセスできないか？（根拠：docs/architecture.md:470）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] EU圏のHTMLにGAタグが入らないか？（根拠：docs/architecture.md:494）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] GAの広告保存・個人化が拒否されるか？（根拠：docs/architecture.md:495）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 測定ID未設定でもGAタグが出ないか？（根拠：docs/architecture.md:496）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 壊れた共有コードで例外画面にならないか？（根拠：docs/architecture.md:501）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 未対応言語が読み込みパスに使われないか？（根拠：docs/architecture.md:502）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] Pyodide読込中もUIと準備表示が出るか？（根拠：docs/architecture.md:525）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] Pyodide準備前に実行できてしまわないか？（根拠：docs/architecture.md:532）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] LPと一緒にアプリ本体まで検索対象にならないか？（根拠：docs/architecture.md:607）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] robots.txtが英語LPまで除外しないか？（根拠：docs/architecture.md:623）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 全言語LPのhreflang相互参照が欠けないか？（根拠：docs/architecture.md:612）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] LPのJSON-LDとOG情報が欠けないか？（根拠：docs/architecture.md:613）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 対応ブラウザでWASMとES2020が動くか？（根拠：docs/architecture.md:663）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] Python 3.12のPyodide環境を維持するか？（根拠：docs/architecture.md:11）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））

#### B. 配置・責務分担

- [x] app配下のHTML・CSS・bundleの配置が崩れないか？（根拠：docs/architecture.md:306）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] LPとアプリのHTML・CSS配置が混ざらないか？（根拠：docs/functional-design.md:163）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] main.jsとeditor.jsの責務が混ざらないか？（根拠：docs/architecture.md:310）: 該当なし（src のコードは変えない）
- [x] runner.jsに翻訳の処理が混ざらないか？（根拠：docs/architecture.md:312）: 該当なし（src のコードは変えない）
- [x] errors.jsに保存の処理が混ざらないか？（根拠：docs/architecture.md:314）: errors.js は変えず、テストから読むだけにする
- [x] おてほん取得がsamples.js以外へ漏れないか？（根拠：docs/architecture.md:316）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 翻訳とおてほんの言語別配置が崩れないか？（根拠：docs/architecture.md:292）: locales の配置は変えず、テストが locales/<言語>/translation.json を読むだけ
- [x] Pyodide配布物がvendor配下から外れないか？（根拠：docs/architecture.md:350）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 開発ツールをscriptsの外に置いていないか？（根拠：docs/architecture.md:294）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 生成画像がassets/screenshotsから外れないか？（根拠：docs/architecture.md:271）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] snake.pngとogp.pngの置き場を間違えていないか？（根拠：docs/functional-design.md:183）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 画像や設計文書が所定の場所から外れないか？（根拠：docs/architecture.md:295）: 設計文書は docs/ のまま改名し、参照（CLAUDE.md・functional-design.md）を付け替える
- [x] 共通のprivacy.htmlの出力先が変わらないか？（根拠：docs/architecture.md:270）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 言語別LPが各言語のフォルダに出力されるか？（根拠：docs/architecture.md:269）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 開発用静的サーバーに別責務が混ざらないか？（根拠：docs/functional-design.md:167）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）

#### C. 開発規約

- [x] 独立した型システムを持ち込んでいないか？（根拠：docs/architecture.md:697）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] ブラウザ向けのESMを保っているか？（根拠：docs/architecture.md:10）: src はESMのまま。テストは CommonJS から動的 import で読む
- [x] Node.js v22未満での運用に変わらないか？（根拠：docs/architecture.md:9）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] i18nextの関連ライブラリの版がずれていないか？（根拠：docs/architecture.md:682）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 50言語の動的ロードが壊れないか？（根拠：docs/architecture.md:19）: 該当なし（読込の仕組みは変えない（テストは i18n.js の LANGUAGES 50言語を使う））
- [x] Vanilla JS構成が崩れないか？（根拠：docs/architecture.md:694）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] localStorage直接保存が崩れないか？（根拠：docs/architecture.md:695）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] Vanilla CSS構成が崩れないか？（根拠：docs/architecture.md:698）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] LPの{{var}}展開が壊れないか？（根拠：docs/architecture.md:699）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 認証追加で利用者情報を持たないか？（根拠：docs/architecture.md:700）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] DB追加でサーバー保存が生じないか？（根拠：docs/architecture.md:701）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] esbuildの版や更新方針が変わっていないか？（根拠：docs/architecture.md:685）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] esbuildでESM bundleを生成できるか？（根拠：docs/architecture.md:274）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 50言語のLPとプライバシー頁を生成できるか？（根拠：docs/architecture.md:591）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 翻訳JSONの構造とキーがずれないか？（根拠：docs/architecture.md:636）: 翻訳JSONは変えず、テストで全50言語の error.* と app.errorUnknown のキーがそろうか確かめる
- [x] Playwrightの版や用途が想定から外れないか？（根拠：docs/architecture.md:686）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] PlaywrightでLP画像を生成できるか？（根拠：docs/architecture.md:593）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] Pyodideがvendor固定から外れないか？（根拠：docs/architecture.md:687）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] CodeMirror各依存が6.xから外れないか？（根拠：docs/architecture.md:678）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 初回約50MB取得で起動不能にならないか？（根拠：docs/architecture.md:664）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 動的サーバー依存で静的配信不能にならないか？（根拠：docs/architecture.md:666）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 既存のHTTPS転送から外れていないか？（根拠：docs/architecture.md:584）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 公開サービスの状態をsystemctlで確かめられるか？（根拠：docs/architecture.md:584）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 公開サービスが外部の3000番を開けないか？（根拠：docs/architecture.md:584）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 本体の依存とPyodideを使える配信になっているか？（根拠：docs/architecture.md:584）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 配信版に開発物やGit履歴が混ざらないか？（根拠：docs/architecture.md:584）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 本番のアクセスログが従来の場所に残るか？（根拠：docs/architecture.md:584）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 試験で本番アクセスログを汚さないか？（根拠：docs/architecture.md:584）: 追加テストはサーバーを起動せず、アクセスログに触れない
- [x] 未試験版や再起動前の版が公開されないか？（根拠：docs/architecture.md:584）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）

#### D. UX方針

- [x] 選択範囲の紫色とテーマ指定が失われないか？（根拠：docs/functional-design.md:80）: 該当なし（表示・操作・エラー文は変えない）
- [x] CodeMirror 6で行番号や色分けが消えないか？（根拠：docs/functional-design.md:77）: 該当なし（表示・操作・エラー文は変えない）
- [x] 入力のたびにコードが自動保存されるか？（根拠：docs/functional-design.md:81）: 該当なし（表示・操作・エラー文は変えない）
- [x] 保存コードの有無で復元と初期値を誤らないか？（根拠：docs/functional-design.md:82）: 該当なし（表示・操作・エラー文は変えない）
- [x] 実行中表示とボタン無効化が欠けないか？（根拠：docs/functional-design.md:87）: 該当なし（表示・操作・エラー文は変えない）
- [x] Pyodide読込中の案内が消えないか？（根拠：docs/functional-design.md:88）: 該当なし（表示・操作・エラー文は変えない）
- [x] print結果が出力エリアから消えないか？（根拠：docs/functional-design.md:89）: 該当なし（表示・操作・エラー文は変えない）
- [x] inputがブラウザの入力欄を開かなくならないか？（根拠：docs/functional-design.md:90）: 該当なし（表示・操作・エラー文は変えない）
- [x] inputの文言がpromptへ渡らないか？（根拠：docs/functional-design.md:91）: 該当なし（表示・操作・エラー文は変えない）
- [x] input取消時にEOFErrorにならないか？（根拠：docs/functional-design.md:92）: 該当なし（表示・操作・エラー文は変えない）
- [x] 対応9エラーの日本語訳が欠けないか？（根拠：docs/functional-design.md:97）: 該当なし（表示・操作・エラー文は変えない）
- [x] エラー行番号の案内形式が崩れないか？（根拠：docs/functional-design.md:98）: 該当なし（表示・操作・エラー文は変えない）
- [x] エラー行のピンク強調がずれないか？（根拠：docs/functional-design.md:99）: 該当なし（表示・操作・エラー文は変えない）
- [x] 英語エラーを折りたたみで確認できるか？（根拠：docs/functional-design.md:100）: 該当なし（表示・操作・エラー文は変えない）
- [x] 子ども向け訳に漢字が混ざらないか？（根拠：docs/functional-design.md:102）: 該当なし（表示・操作・エラー文は変えない）
- [x] エラーに問題箇所と直し方が出るか？（根拠：docs/functional-design.md:104）: 該当なし（表示・操作・エラー文は変えない）
- [x] エラー説明が専門用語だけにならないか？（根拠：docs/functional-design.md:105）: 該当なし（表示・操作・エラー文は変えない）
- [x] 11のおてほんと難易度順が崩れないか？（根拠：docs/functional-design.md:110）: 該当なし（表示・操作・エラー文は変えない）
- [x] おてほんのScratch対応コメントが消えないか？（根拠：docs/functional-design.md:122）: 該当なし（表示・操作・エラー文は変えない）
- [x] おてほん選択で既存コードを無断上書きしないか？（根拠：docs/functional-design.md:123）: 該当なし（表示・操作・エラー文は変えない）
- [x] 共有URLのハッシュ生成とコピーが壊れないか？（根拠：docs/functional-design.md:127）: 該当なし（表示・操作・エラー文は変えない）
- [x] 初回バナーを表示し閉じられるか？（根拠：docs/functional-design.md:132）: 該当なし（表示・操作・エラー文は変えない）
- [x] Heroのマスコットの動きが失われないか？（根拠：docs/functional-design.md:40）: 該当なし（表示・操作・エラー文は変えない）
- [x] LPの4特徴カードが欠けないか？（根拠：docs/functional-design.md:42）: 該当なし（表示・操作・エラー文は変えない）
- [x] コード例3件のコードと出力が崩れないか？（根拠：docs/functional-design.md:43）: 該当なし（表示・操作・エラー文は変えない）
- [x] 使い方3ステップの順序を誤らないか？（根拠：docs/functional-design.md:44）: 該当なし（表示・操作・エラー文は変えない）
- [x] 保護者向けの安心3項目が欠けないか？（根拠：docs/functional-design.md:45）: 該当なし（表示・操作・エラー文は変えない）
- [x] CTAのオレンジ色とパルスが失われないか？（根拠：docs/functional-design.md:46）: 該当なし（表示・操作・エラー文は変えない）
- [x] SEOの3設定が生成HTMLから欠けないか？（根拠：docs/functional-design.md:47）: 該当なし（表示・操作・エラー文は変えない）
- [x] 動きを減らす設定が無視されないか？（根拠：docs/functional-design.md:48）: 該当なし（表示・操作・エラー文は変えない）
- [x] アプリの上下構成とnoindexが崩れないか？（根拠：docs/functional-design.md:52）: 該当なし（表示・操作・エラー文は変えない）
- [x] ヘッダー・固定高エディタ・操作欄が崩れないか？（根拠：docs/functional-design.md:59）: 該当なし（表示・操作・エラー文は変えない）
- [x] 出力欄と初回バナーの順序が崩れないか？（根拠：docs/functional-design.md:66）: 該当なし（表示・操作・エラー文は変えない）
- [x] 初めて開く子のブラウザの第一希望が反映されるか？（根拠：docs/functional-design.md:196）: 該当なし（表示・操作・エラー文は変えない）
- [x] 開始ボタンの文言が選んだ言語に合っているか？（根拠：docs/functional-design.md:196）: 該当なし（表示・操作・エラー文は変えない）
- [x] 言語変更で入力や実行結果が消えないか？（根拠：docs/functional-design.md:219）: 該当なし（表示・操作・エラー文は変えない）
- [x] 言語を明示したURLがブラウザ設定で上書きされないか？（根拠：docs/functional-design.md:212）: 該当なし（表示・操作・エラー文は変えない）
- [x] 言語別トップとプライバシーが50言語あるか？（根拠：docs/functional-design.md:212）: 該当なし（表示・操作・エラー文は変えない）
- [x] 練習直開きの言語優先順を誤らないか？（根拠：docs/functional-design.md:213）: 該当なし（表示・操作・エラー文は変えない）
- [x] 自動判定の言語を保存してしまわないか？（根拠：docs/functional-design.md:213）: 該当なし（表示・操作・エラー文は変えない）
- [x] 未設定の質問送信ボタンが現れないか？（根拠：docs/functional-design.md:214）: 該当なし（表示・操作・エラー文は変えない）
- [x] 初回応答と練習画面の言語が食い違わないか？（根拠：docs/functional-design.md:218）: 該当なし（表示・操作・エラー文は変えない）
- [x] 起動から再読込までのブラウザ試験が抜けないか？（根拠：docs/functional-design.md:220）: 該当なし（表示・操作・エラー文は変えない）
- [x] 言語判定にOS設定や位置情報を使っていないか？（根拠：docs/functional-design.md:212）: 該当なし（表示・操作・エラー文は変えない）

## 作業ログ

- ブランチ: tn/2027年1月2日-英語のエラーが分からない子どもの仕事に絞りたい（customer-jobへの整理） / 作業場所: /home/exedev/worktrees/online-python-tn-2027年1月2日-英語のエラーが分からない子どもの仕事に絞りたい（customer-jobへの整理）
- 2027-01-02：`git mv` で `docs/customer-job.md` へ改名し、596行→94行（Bob Moesta式の7節）に書き直した。SM1〜SM11 の番号はすべて残した。参照は `CLAUDE.md:12`・`docs/functional-design.md:188` を付け替えた。
- 2027-01-02：`test/error-messages.test.js` を追加（基準A・B・C、9件）。全50言語で24種＋分からないエラーの文がそろい、英語のままの文は0件だった。`npm test` 39件すべて合格。
- 試す：hi の `error.nameNotDefined` を消す／fr の `error.divisionByZero` を英語にする／`invalid syntax` の型を壊す → A・B・C がそれぞれ落ちることを確かめ、元に戻した。
- Mermaid 図の描画は、この台に mmdc が無いため未確認（図は flowchart 4つの箱だけ）。
- 2027-01-02：本人「いつものボブ前スタ式でいいよ」を受け、Job の3層・Struggling Moment・Four Forces・Switch Timeline・Competing Solutions・できたの確かめ方・Job の外、の7節に組み直した。

## Result

### 中学生向け

- 「この製品は何のためにあるか」を書いた文書を、「英語のエラーが読めない子どもが、自分の言葉で読んで直せる」という1つの目的に絞って短くしました。その目的が守られているかを、全50言語について自動で確かめるテストも足しました。今は全部の言語でエラーの説明がそろっています。

### 結果

- `docs/customer-job.md`（596行→94行、Bob Moesta式7節）、`test/error-messages.test.js`（9件）、`CLAUDE.md`・`docs/functional-design.md` の参照付け替え。commit `fcefc02`。

## Discussion

- スキル改良提案: なし

## Closing

- 状態: done
- 次のゲート: なし
- close 条件:
  - [x] Spec から外れていない
  - [x] 実装成果が Result に記録されている
  - [x] 最終レビューを実施した
  - [x] 未記録の作業ログが記録済み

### 最終レビュー

- 原本 checklist: `docs/development-checklist.md`（設計レビューと同じ原本）
- レビュー結果: 通過（2027-01-02。npm test 39件合格、src・locales の差分なし）
- 未通過時の扱い: Close せず Result または Discussion へ戻す

#### サイト共通の物差し

- [x] 背景が指定配色とドット柄から外れないか？（根拠：docs/functional-design.md:139）: 該当なし（画面の見た目は変えない）
- [x] ボタンと枠の角丸・色・太さが崩れないか？（根拠：docs/functional-design.md:141）: 該当なし（画面の見た目は変えない）
- [x] マスコットの表示寸法や動きが変わらないか？（根拠：docs/functional-design.md:142）: 該当なし（画面の見た目は変えない）
- [x] 子ども向け操作語が漢字表記にならないか？（根拠：docs/functional-design.md:144）: 該当なし（画面の見た目は変えない）
- [x] LP見出しと特徴カードの装飾が失われないか？（根拠：docs/functional-design.md:145）: 該当なし（画面の見た目は変えない）
- [x] 特徴カードのホバー反応が失われないか？（根拠：docs/functional-design.md:146）: 該当なし（画面の見た目は変えない）
- [x] 動きを減らすOS設定が無視されないか？（根拠：docs/functional-design.md:147）: 該当なし（画面の見た目は変えない）
- [x] 本文幅や余白、行間、本文色が崩れないか？（根拠：docs/functional-design.md:224）: 該当なし（画面の見た目は変えない）
- [x] 狭い画面でマスコットが見切れないか？（根拠：docs/functional-design.md:224）: 該当なし（画面の見た目は変えない）
- [x] コード欄の横スクロールがページ全体に広がらないか？（根拠：docs/functional-design.md:224）: 該当なし（画面の見た目は変えない）
- [x] 言語メニューの外観と44px操作域が崩れないか？（根拠：docs/functional-design.md:225）: 該当なし（画面の見た目は変えない）
- [x] 練習用ボタンが狭幅や英語で切れないか？（根拠：docs/functional-design.md:225）: 該当なし（画面の見た目は変えない）
- [x] 指定幅・言語・各ページの確認が抜けないか？（根拠：docs/functional-design.md:226）: 該当なし（画面の見た目は変えない）

#### A. アーキテクチャ

- [x] UIがServiceを通らず処理を抱えていないか？（根拠：docs/architecture.md:133）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] UIからData層へ直接アクセスしていないか？（根拠：docs/architecture.md:133）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 実行や翻訳の制御がService層から漏れないか？（根拠：docs/architecture.md:134）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] Service層がDOMを直接操作していないか？（根拠：docs/architecture.md:134）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] Data層にビジネスロジックが入っていないか？（根拠：docs/architecture.md:135）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 画面のコードがRunnerまで届くか？（根拠：docs/architecture.md:179）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] Pythonコードがブラウザ外で実行されないか？（根拠：docs/architecture.md:180）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 正常終了時の標準出力が画面に出るか？（根拠：docs/architecture.md:183）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] Pythonエラーが利用言語で表示されるか？（根拠：docs/architecture.md:188）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] エラー行が正しく強調表示されるか？（根拠：docs/architecture.md:192）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 共有操作でコード入りURLをコピーできるか？（根拠：docs/architecture.md:209）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 共有URLのコードがエディタへ復元されるか？（根拠：docs/architecture.md:217）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 言語の指定がないときも英語で開くか？（根拠：docs/architecture.md:224）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] トップの言語判定で重みと順序を誤らないか？（根拠：docs/architecture.md:224）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 自動言語応答でキャッシュが言語混在しないか？（根拠：docs/architecture.md:224）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 言語別URLから練習画面へ言語を引き継ぐか？（根拠：docs/architecture.md:224）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 練習画面の言語優先順位が崩れないか？（根拠：docs/architecture.md:228）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] ar・fa・ur・heが右書きで表示されるか？（根拠：docs/architecture.md:240）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 編集コードがpython-editor-codeへ残るか？（根拠：docs/architecture.md:334）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 選択言語がpreferred-langへ残るか？（根拠：docs/architecture.md:335）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 閉じたバナーが再表示されないか？（根拠：docs/architecture.md:336）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 共有コードがサーバーへ永続保存されないか？（根拠：docs/architecture.md:337）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] サンプルも言語別の静的JSONで配っているか？（根拠：docs/architecture.md:339）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 翻訳を静的JSONとして配っているか？（根拠：docs/architecture.md:338）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 利用者の保存先がlocalStorage以外に増えていないか？（根拠：docs/architecture.md:365）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 共有URLでコードを自己バックアップできるか？（根拠：docs/architecture.md:365）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 保存対象がコードだけで5MBを超えないか？（根拠：docs/architecture.md:556）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 実行・保存コードがサーバーへ送られないか？（根拠：docs/architecture.md:485）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 明示操作なしに共有URLを生成しないか？（根拠：docs/architecture.md:486）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 実行中のPythonが外部へ通信できないか？（根拠：docs/architecture.md:471）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] Pythonがブラウザの外のOSを操作できないか？（根拠：docs/architecture.md:472）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] Pythonからブラウザ外へアクセスできないか？（根拠：docs/architecture.md:470）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] EU圏のHTMLにGAタグが入らないか？（根拠：docs/architecture.md:494）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] GAの広告保存・個人化が拒否されるか？（根拠：docs/architecture.md:495）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 測定ID未設定でもGAタグが出ないか？（根拠：docs/architecture.md:496）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 壊れた共有コードで例外画面にならないか？（根拠：docs/architecture.md:501）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 未対応言語が読み込みパスに使われないか？（根拠：docs/architecture.md:502）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] Pyodide読込中もUIと準備表示が出るか？（根拠：docs/architecture.md:525）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] Pyodide準備前に実行できてしまわないか？（根拠：docs/architecture.md:532）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] LPと一緒にアプリ本体まで検索対象にならないか？（根拠：docs/architecture.md:607）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] robots.txtが英語LPまで除外しないか？（根拠：docs/architecture.md:623）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 全言語LPのhreflang相互参照が欠けないか？（根拠：docs/architecture.md:612）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] LPのJSON-LDとOG情報が欠けないか？（根拠：docs/architecture.md:613）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] 対応ブラウザでWASMとES2020が動くか？（根拠：docs/architecture.md:663）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））
- [x] Python 3.12のPyodide環境を維持するか？（根拠：docs/architecture.md:11）: 該当なし（実行・翻訳・配信の処理は変えない（テストで読むだけ））

#### B. 配置・責務分担

- [x] app配下のHTML・CSS・bundleの配置が崩れないか？（根拠：docs/architecture.md:306）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] LPとアプリのHTML・CSS配置が混ざらないか？（根拠：docs/functional-design.md:163）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] main.jsとeditor.jsの責務が混ざらないか？（根拠：docs/architecture.md:310）: 該当なし（src のコードは変えない）
- [x] runner.jsに翻訳の処理が混ざらないか？（根拠：docs/architecture.md:312）: 該当なし（src のコードは変えない）
- [x] errors.jsに保存の処理が混ざらないか？（根拠：docs/architecture.md:314）: git diff main で src/errors.js に変更が無いことを見た。テストは import で読むだけ
- [x] おてほん取得がsamples.js以外へ漏れないか？（根拠：docs/architecture.md:316）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 翻訳とおてほんの言語別配置が崩れないか？（根拠：docs/architecture.md:292）: git diff main で locales/ に変更が無いことを見た
- [x] Pyodide配布物がvendor配下から外れないか？（根拠：docs/architecture.md:350）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 開発ツールをscriptsの外に置いていないか？（根拠：docs/architecture.md:294）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 生成画像がassets/screenshotsから外れないか？（根拠：docs/architecture.md:271）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] snake.pngとogp.pngの置き場を間違えていないか？（根拠：docs/functional-design.md:183）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 画像や設計文書が所定の場所から外れないか？（根拠：docs/architecture.md:295）: git mv で docs/customer-job.md へ改名し、grep で customer-problems の参照が履歴の案内1行以外に無いことを見た
- [x] 共通のprivacy.htmlの出力先が変わらないか？（根拠：docs/architecture.md:270）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 言語別LPが各言語のフォルダに出力されるか？（根拠：docs/architecture.md:269）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 開発用静的サーバーに別責務が混ざらないか？（根拠：docs/functional-design.md:167）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）

#### C. 開発規約

- [x] 独立した型システムを持ち込んでいないか？（根拠：docs/architecture.md:697）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] ブラウザ向けのESMを保っているか？（根拠：docs/architecture.md:10）: src は変更なし。テストの動的 import で errors.js・i18n.js がESMのまま読めた（9件合格）
- [x] Node.js v22未満での運用に変わらないか？（根拠：docs/architecture.md:9）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] i18nextの関連ライブラリの版がずれていないか？（根拠：docs/architecture.md:682）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 50言語の動的ロードが壊れないか？（根拠：docs/architecture.md:19）: 該当なし（読込の仕組みは変えない（テストは i18n.js の LANGUAGES 50言語を使う））
- [x] Vanilla JS構成が崩れないか？（根拠：docs/architecture.md:694）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] localStorage直接保存が崩れないか？（根拠：docs/architecture.md:695）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] Vanilla CSS構成が崩れないか？（根拠：docs/architecture.md:698）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] LPの{{var}}展開が壊れないか？（根拠：docs/architecture.md:699）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 認証追加で利用者情報を持たないか？（根拠：docs/architecture.md:700）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] DB追加でサーバー保存が生じないか？（根拠：docs/architecture.md:701）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] esbuildの版や更新方針が変わっていないか？（根拠：docs/architecture.md:685）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] esbuildでESM bundleを生成できるか？（根拠：docs/architecture.md:274）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 50言語のLPとプライバシー頁を生成できるか？（根拠：docs/architecture.md:591）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 翻訳JSONの構造とキーがずれないか？（根拠：docs/architecture.md:636）: test/error-messages.test.js の基準A・Bで全50言語の25キーがそろい、英語のままの文が0件だった
- [x] Playwrightの版や用途が想定から外れないか？（根拠：docs/architecture.md:686）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] PlaywrightでLP画像を生成できるか？（根拠：docs/architecture.md:593）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] Pyodideがvendor固定から外れないか？（根拠：docs/architecture.md:687）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] CodeMirror各依存が6.xから外れないか？（根拠：docs/architecture.md:678）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 初回約50MB取得で起動不能にならないか？（根拠：docs/architecture.md:664）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 動的サーバー依存で静的配信不能にならないか？（根拠：docs/architecture.md:666）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 既存のHTTPS転送から外れていないか？（根拠：docs/architecture.md:584）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 公開サービスの状態をsystemctlで確かめられるか？（根拠：docs/architecture.md:584）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 公開サービスが外部の3000番を開けないか？（根拠：docs/architecture.md:584）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 本体の依存とPyodideを使える配信になっているか？（根拠：docs/architecture.md:584）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 配信版に開発物やGit履歴が混ざらないか？（根拠：docs/architecture.md:584）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 本番のアクセスログが従来の場所に残るか？（根拠：docs/architecture.md:584）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）
- [x] 試験で本番アクセスログを汚さないか？（根拠：docs/architecture.md:584）: npm test 39件合格。追加テストはサーバーを起動しない
- [x] 未試験版や再起動前の版が公開されないか？（根拠：docs/architecture.md:584）: 該当なし（HTML・CSS・画像・配布物・サーバー・依存・生成・配信は変えない。変えるのは docs 1本の改名と書き直し、テスト1本の追加だけ）

#### D. UX方針

- [x] 選択範囲の紫色とテーマ指定が失われないか？（根拠：docs/functional-design.md:80）: 該当なし（表示・操作・エラー文は変えない）
- [x] CodeMirror 6で行番号や色分けが消えないか？（根拠：docs/functional-design.md:77）: 該当なし（表示・操作・エラー文は変えない）
- [x] 入力のたびにコードが自動保存されるか？（根拠：docs/functional-design.md:81）: 該当なし（表示・操作・エラー文は変えない）
- [x] 保存コードの有無で復元と初期値を誤らないか？（根拠：docs/functional-design.md:82）: 該当なし（表示・操作・エラー文は変えない）
- [x] 実行中表示とボタン無効化が欠けないか？（根拠：docs/functional-design.md:87）: 該当なし（表示・操作・エラー文は変えない）
- [x] Pyodide読込中の案内が消えないか？（根拠：docs/functional-design.md:88）: 該当なし（表示・操作・エラー文は変えない）
- [x] print結果が出力エリアから消えないか？（根拠：docs/functional-design.md:89）: 該当なし（表示・操作・エラー文は変えない）
- [x] inputがブラウザの入力欄を開かなくならないか？（根拠：docs/functional-design.md:90）: 該当なし（表示・操作・エラー文は変えない）
- [x] inputの文言がpromptへ渡らないか？（根拠：docs/functional-design.md:91）: 該当なし（表示・操作・エラー文は変えない）
- [x] input取消時にEOFErrorにならないか？（根拠：docs/functional-design.md:92）: 該当なし（表示・操作・エラー文は変えない）
- [x] 対応9エラーの日本語訳が欠けないか？（根拠：docs/functional-design.md:97）: 該当なし（表示・操作・エラー文は変えない）
- [x] エラー行番号の案内形式が崩れないか？（根拠：docs/functional-design.md:98）: 該当なし（表示・操作・エラー文は変えない）
- [x] エラー行のピンク強調がずれないか？（根拠：docs/functional-design.md:99）: 該当なし（表示・操作・エラー文は変えない）
- [x] 英語エラーを折りたたみで確認できるか？（根拠：docs/functional-design.md:100）: 該当なし（表示・操作・エラー文は変えない）
- [x] 子ども向け訳に漢字が混ざらないか？（根拠：docs/functional-design.md:102）: 該当なし（表示・操作・エラー文は変えない）
- [x] エラーに問題箇所と直し方が出るか？（根拠：docs/functional-design.md:104）: 該当なし（表示・操作・エラー文は変えない）
- [x] エラー説明が専門用語だけにならないか？（根拠：docs/functional-design.md:105）: 該当なし（表示・操作・エラー文は変えない）
- [x] 11のおてほんと難易度順が崩れないか？（根拠：docs/functional-design.md:110）: 該当なし（表示・操作・エラー文は変えない）
- [x] おてほんのScratch対応コメントが消えないか？（根拠：docs/functional-design.md:122）: 該当なし（表示・操作・エラー文は変えない）
- [x] おてほん選択で既存コードを無断上書きしないか？（根拠：docs/functional-design.md:123）: 該当なし（表示・操作・エラー文は変えない）
- [x] 共有URLのハッシュ生成とコピーが壊れないか？（根拠：docs/functional-design.md:127）: 該当なし（表示・操作・エラー文は変えない）
- [x] 初回バナーを表示し閉じられるか？（根拠：docs/functional-design.md:132）: 該当なし（表示・操作・エラー文は変えない）
- [x] Heroのマスコットの動きが失われないか？（根拠：docs/functional-design.md:40）: 該当なし（表示・操作・エラー文は変えない）
- [x] LPの4特徴カードが欠けないか？（根拠：docs/functional-design.md:42）: 該当なし（表示・操作・エラー文は変えない）
- [x] コード例3件のコードと出力が崩れないか？（根拠：docs/functional-design.md:43）: 該当なし（表示・操作・エラー文は変えない）
- [x] 使い方3ステップの順序を誤らないか？（根拠：docs/functional-design.md:44）: 該当なし（表示・操作・エラー文は変えない）
- [x] 保護者向けの安心3項目が欠けないか？（根拠：docs/functional-design.md:45）: 該当なし（表示・操作・エラー文は変えない）
- [x] CTAのオレンジ色とパルスが失われないか？（根拠：docs/functional-design.md:46）: 該当なし（表示・操作・エラー文は変えない）
- [x] SEOの3設定が生成HTMLから欠けないか？（根拠：docs/functional-design.md:47）: 該当なし（表示・操作・エラー文は変えない）
- [x] 動きを減らす設定が無視されないか？（根拠：docs/functional-design.md:48）: 該当なし（表示・操作・エラー文は変えない）
- [x] アプリの上下構成とnoindexが崩れないか？（根拠：docs/functional-design.md:52）: 該当なし（表示・操作・エラー文は変えない）
- [x] ヘッダー・固定高エディタ・操作欄が崩れないか？（根拠：docs/functional-design.md:59）: 該当なし（表示・操作・エラー文は変えない）
- [x] 出力欄と初回バナーの順序が崩れないか？（根拠：docs/functional-design.md:66）: 該当なし（表示・操作・エラー文は変えない）
- [x] 初めて開く子のブラウザの第一希望が反映されるか？（根拠：docs/functional-design.md:196）: 該当なし（表示・操作・エラー文は変えない）
- [x] 開始ボタンの文言が選んだ言語に合っているか？（根拠：docs/functional-design.md:196）: 該当なし（表示・操作・エラー文は変えない）
- [x] 言語変更で入力や実行結果が消えないか？（根拠：docs/functional-design.md:219）: 該当なし（表示・操作・エラー文は変えない）
- [x] 言語を明示したURLがブラウザ設定で上書きされないか？（根拠：docs/functional-design.md:212）: 該当なし（表示・操作・エラー文は変えない）
- [x] 言語別トップとプライバシーが50言語あるか？（根拠：docs/functional-design.md:212）: 該当なし（表示・操作・エラー文は変えない）
- [x] 練習直開きの言語優先順を誤らないか？（根拠：docs/functional-design.md:213）: 該当なし（表示・操作・エラー文は変えない）
- [x] 自動判定の言語を保存してしまわないか？（根拠：docs/functional-design.md:213）: 該当なし（表示・操作・エラー文は変えない）
- [x] 未設定の質問送信ボタンが現れないか？（根拠：docs/functional-design.md:214）: 該当なし（表示・操作・エラー文は変えない）
- [x] 初回応答と練習画面の言語が食い違わないか？（根拠：docs/functional-design.md:218）: 該当なし（表示・操作・エラー文は変えない）
- [x] 起動から再読込までのブラウザ試験が抜けないか？（根拠：docs/functional-design.md:220）: 該当なし（表示・操作・エラー文は変えない）
- [x] 言語判定にOS設定や位置情報を使っていないか？（根拠：docs/functional-design.md:212）: 該当なし（表示・操作・エラー文は変えない）
