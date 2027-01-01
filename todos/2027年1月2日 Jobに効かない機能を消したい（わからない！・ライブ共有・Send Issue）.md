---
status: in-progress
format: rough-dev
devStage: implementing
priority: normal
scheduled: 2027-01-02T16:00:00.000+09:00
dateCreated: 2027-01-02T16:00:00.000+09:00
dateModified: 2027-01-02T16:00:00.000+09:00
doneWhen: 「わからない！」ボタン・ライブ共有とチャット・Send Issue のコードと翻訳が消え、npm test が通り、本番の /app/ に3つのボタンが出ず /api/live が404を返す
tags:
  - task
  - handoff
---

# 2027年1月2日 Jobに効かない機能を消したい（わからない！・ライブ共有・Send Issue）

> 状態：実装とレビュー済み・本番反映の許可待ち
> 次のゲート：（ユーザー）スクショを見て、本番へ出してよいか答える

## 0) Handoff

### 依頼の原文

「では余計な実装を削除していこう」→ 4候補から「①「わからない！」ボタン, ②ライブ共有・チャット, ③ Send Issue ボタン」を選んだ。

### 期待する挙動

練習画面から3つの機能が消え、残る機能（エディタ・実行・エラーの言い換え・行のハイライト・入力欄・おてほん・言語切替・自動保存・共有リンク）はそのまま動く。

### 既知の原因・観測事実

- 本番サービスは `UnsetEnvironment=DISCORD_WEBHOOK`。「わからない！」はサーバーが HTML から消している（`server.js:541`）。
- ライブ共有は `src/liveShare.js`・`src/liveChat.js`・`server.js` の `/api/live`。API はアクセスログに残らず利用数は不明。
- 本番は `~/.local/share/online-python/current` → `releases/20270101-BRhBUoRL`。

### 対象ファイル・対象repo

online-python：`app/index.html`・`app/style.css`・`src/main.js`・`src/liveShare.js`・`src/liveChat.js`・`server.js`・`locales/*/translation.json`・`test/help-disabled.test.js`・`test/language.test.js`・`README.md`・`docs/`。

### 実装時の注意

④周辺機能（タブ・全画面・案内の帯）、共有リンク、フッターの「Help translate」は残す。本番へ出すのは本人の許可のあと。

### 推奨テスト・確認

`npm run build`・`npm run validate:i18n`・`npm test`、試しのサーバーでエラー→直して再実行、本番で help-btn・issue-btn が0件・`/api/live` が404。

### 参考ノート・資料

計画：`/home/exedev/.claude/plans/binary-bubbling-clarke.md`。添付なし。

### 最初の行動

（AIエージェント）Spec を固める（設計レビューを通し、app/index.html から3機能の要素を消す）

## 概要

- When: 2027年1月2日
- Where: online-python の練習画面とサーバー
- Who: 本人（Feelさん）と AI
- What: Job に効かない3機能（わからない！・ライブ共有とチャット・Send Issue）を消す
- Why: Job（英語のエラーを自分の言葉で読んで直す）に効かないコードを減らし、画面と手入れを軽くする

## Spec

### 決定事項

- 要件変更: あり（練習画面から押せるボタンが3つ減る）。
- ①②③のコード・画面・翻訳キー・テスト・文書を消す。④周辺機能・共有リンク・翻訳協力リンクは残す。
- 本番は前回の公開版を写して変わったファイルだけ上書きし、`current` を付け替えて再起動する。戻すときは `current` を前の版へ戻す。

### 却下案

なし

### 未決事項

なし

### 完了条件

- [ ] 「わからない！」ボタン・ライブ共有とチャット・Send Issue のコードと翻訳が消え、npm test が通り、本番の /app/ に3つのボタンが出ず /api/live が404を返す

### 検証

- 検証方式: `hybrid`
- 検証コマンド: `npm run build`、`npm run validate:i18n`、`npm test`、`grep -rn "liveShare\|liveChat\|/api/live\|/api/help\|issue-btn\|help-btn\|sendDiscord" server.js src app locales test`
- 手動確認: 試しのサーバーで `/app/` を開き、わざとエラー → 母語の説明と行のハイライト → 直して再実行。スマホ幅のスクショを本人に渡す。
- 成功条件: 上の完了条件。
- 試す: 消したあとの画面で、実行・おてほん・共有リンク・言語切替を1回ずつ押し、コンソールにエラーが出ないことを見る。
- 別の目: 道具は変えないため省く。
- 再実行ルール: 実装中は build と関係するテストだけを回し、固めたあとに全体を1回回す。コードを変えたら再実行する。
- 未実施時の扱い: 完了処理を止め、未確認の内容を残す。

### 設計レビュー

- 原本 checklist: `docs/development-checklist.md`
- レビュー結果: 通過（2027-01-02。全章を開き、3機能の要素・処理・翻訳キーだけを消し、残る機能と LP は変えない設計を確認）
- 未通過時の扱い: 実装へ進まず Spec または Discussion へ戻す

#### サイト共通の物差し

- [x] 背景が指定配色とドット柄から外れないか？（根拠：docs/functional-design.md:139）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] ボタンと枠の角丸・色・太さが崩れないか？（根拠：docs/functional-design.md:141）: 消すボタンの指定だけ style.css から消し、残るボタンの角丸・色・太さの指定は触らない
- [x] マスコットの表示寸法や動きが変わらないか？（根拠：docs/functional-design.md:142）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 子ども向け操作語が漢字表記にならないか？（根拠：docs/functional-design.md:144）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] LP見出しと特徴カードの装飾が失われないか？（根拠：docs/functional-design.md:145）: 該当なし（LP・検索向けの生成物（index.html.tpl・build-lp）は変えない）
- [x] 特徴カードのホバー反応が失われないか？（根拠：docs/functional-design.md:146）: 該当なし（LP・検索向けの生成物（index.html.tpl・build-lp）は変えない）
- [x] 動きを減らすOS設定が無視されないか？（根拠：docs/functional-design.md:147）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 本文幅や余白、行間、本文色が崩れないか？（根拠：docs/functional-design.md:224）: 操作欄の余白が、ボタンが減ったあとも同じ値のままかをスクショで見る
- [x] 狭い画面でマスコットが見切れないか？（根拠：docs/functional-design.md:224）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] コード欄の横スクロールがページ全体に広がらないか？（根拠：docs/functional-design.md:224）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 言語メニューの外観と44px操作域が崩れないか？（根拠：docs/functional-design.md:225）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 練習用ボタンが狭幅や英語で切れないか？（根拠：docs/functional-design.md:225）: ボタンが3つ減るので、残るボタンの並びが狭い幅で崩れないかをスマホ幅のスクショで見る
- [x] 指定幅・言語・各ページの確認が抜けないか？（根拠：docs/functional-design.md:226）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる

#### A. アーキテクチャ

- [x] UIがServiceを通らず処理を抱えていないか？（根拠：docs/architecture.md:133）: main.js から live・help・issue の処理を消すだけで、残る処理の層は変えない
- [x] UIからData層へ直接アクセスしていないか？（根拠：docs/architecture.md:133）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 実行や翻訳の制御がService層から漏れないか？（根拠：docs/architecture.md:134）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] Service層がDOMを直接操作していないか？（根拠：docs/architecture.md:134）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] Data層にビジネスロジックが入っていないか？（根拠：docs/architecture.md:135）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 画面のコードがRunnerまで届くか？（根拠：docs/architecture.md:179）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] Pythonコードがブラウザ外で実行されないか？（根拠：docs/architecture.md:180）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 正常終了時の標準出力が画面に出るか？（根拠：docs/architecture.md:183）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] Pythonエラーが利用言語で表示されるか？（根拠：docs/architecture.md:188）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] エラー行が正しく強調表示されるか？（根拠：docs/architecture.md:192）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 共有操作でコード入りURLをコピーできるか？（根拠：docs/architecture.md:209）: 共有リンク（storage.js）は残す。live 用の # 処理だけ消す
- [x] 共有URLのコードがエディタへ復元されるか？（根拠：docs/architecture.md:217）: 共有URLの復元（storage.js の location.hash）は残す
- [x] 言語の指定がないときも英語で開くか？（根拠：docs/architecture.md:224）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] トップの言語判定で重みと順序を誤らないか？（根拠：docs/architecture.md:224）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 自動言語応答でキャッシュが言語混在しないか？（根拠：docs/architecture.md:224）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 言語別URLから練習画面へ言語を引き継ぐか？（根拠：docs/architecture.md:224）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 練習画面の言語優先順位が崩れないか？（根拠：docs/architecture.md:228）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] ar・fa・ur・heが右書きで表示されるか？（根拠：docs/architecture.md:240）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 編集コードがpython-editor-codeへ残るか？（根拠：docs/architecture.md:334）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 選択言語がpreferred-langへ残るか？（根拠：docs/architecture.md:335）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 閉じたバナーが再表示されないか？（根拠：docs/architecture.md:336）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 共有コードがサーバーへ永続保存されないか？（根拠：docs/architecture.md:337）: /api/live の部屋（サーバー内のメモリ）を消すので、サーバーに残るものがさらに減る
- [x] サンプルも言語別の静的JSONで配っているか？（根拠：docs/architecture.md:339）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 翻訳を静的JSONとして配っているか？（根拠：docs/architecture.md:338）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 利用者の保存先がlocalStorage以外に増えていないか？（根拠：docs/architecture.md:365）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 共有URLでコードを自己バックアップできるか？（根拠：docs/architecture.md:365）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 保存対象がコードだけで5MBを超えないか？（根拠：docs/architecture.md:556）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 実行・保存コードがサーバーへ送られないか？（根拠：docs/architecture.md:485）: /api/help（コードを Discord へ送る）と /api/live（コードをサーバーへ送る）を消し、コードがサーバーへ送られる経路が無くなる
- [x] 明示操作なしに共有URLを生成しないか？（根拠：docs/architecture.md:486）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 実行中のPythonが外部へ通信できないか？（根拠：docs/architecture.md:471）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] Pythonがブラウザの外のOSを操作できないか？（根拠：docs/architecture.md:472）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] Pythonからブラウザ外へアクセスできないか？（根拠：docs/architecture.md:470）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] EU圏のHTMLにGAタグが入らないか？（根拠：docs/architecture.md:494）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] GAの広告保存・個人化が拒否されるか？（根拠：docs/architecture.md:495）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 測定ID未設定でもGAタグが出ないか？（根拠：docs/architecture.md:496）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 壊れた共有コードで例外画面にならないか？（根拠：docs/architecture.md:501）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 未対応言語が読み込みパスに使われないか？（根拠：docs/architecture.md:502）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] Pyodide読込中もUIと準備表示が出るか？（根拠：docs/architecture.md:525）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] Pyodide準備前に実行できてしまわないか？（根拠：docs/architecture.md:532）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] LPと一緒にアプリ本体まで検索対象にならないか？（根拠：docs/architecture.md:607）: 該当なし（LP・検索向けの生成物（index.html.tpl・build-lp）は変えない）
- [x] robots.txtが英語LPまで除外しないか？（根拠：docs/architecture.md:623）: 該当なし（LP・検索向けの生成物（index.html.tpl・build-lp）は変えない）
- [x] 全言語LPのhreflang相互参照が欠けないか？（根拠：docs/architecture.md:612）: 該当なし（LP・検索向けの生成物（index.html.tpl・build-lp）は変えない）
- [x] LPのJSON-LDとOG情報が欠けないか？（根拠：docs/architecture.md:613）: 該当なし（LP・検索向けの生成物（index.html.tpl・build-lp）は変えない）
- [x] 対応ブラウザでWASMとES2020が動くか？（根拠：docs/architecture.md:663）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] Python 3.12のPyodide環境を維持するか？（根拠：docs/architecture.md:11）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる

#### B. 配置・責務分担

- [x] app配下のHTML・CSS・bundleの配置が崩れないか？（根拠：docs/architecture.md:306）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] LPとアプリのHTML・CSS配置が混ざらないか？（根拠：docs/functional-design.md:163）: 該当なし（LP と app の配置は変えない）
- [x] main.jsとeditor.jsの責務が混ざらないか？（根拠：docs/architecture.md:310）: main.js から live の表示処理を消し、editor.js は変えない
- [x] runner.jsに翻訳の処理が混ざらないか？（根拠：docs/architecture.md:312）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] errors.jsに保存の処理が混ざらないか？（根拠：docs/architecture.md:314）: errors.js は変えない
- [x] おてほん取得がsamples.js以外へ漏れないか？（根拠：docs/architecture.md:316）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 翻訳とおてほんの言語別配置が崩れないか？（根拠：docs/architecture.md:292）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] Pyodide配布物がvendor配下から外れないか？（根拠：docs/architecture.md:350）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 開発ツールをscriptsの外に置いていないか？（根拠：docs/architecture.md:294）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 生成画像がassets/screenshotsから外れないか？（根拠：docs/architecture.md:271）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] snake.pngとogp.pngの置き場を間違えていないか？（根拠：docs/functional-design.md:183）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 画像や設計文書が所定の場所から外れないか？（根拠：docs/architecture.md:295）: 設計文書は docs/ のまま。消した機能の記述を消す
- [x] 共通のprivacy.htmlの出力先が変わらないか？（根拠：docs/architecture.md:270）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 言語別LPが各言語のフォルダに出力されるか？（根拠：docs/architecture.md:269）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 開発用静的サーバーに別責務が混ざらないか？（根拠：docs/functional-design.md:167）: 開発用サーバーの /api/live・/api/help を消し、静的配信と言語判定だけが残る

#### C. 開発規約

- [x] 独立した型システムを持ち込んでいないか？（根拠：docs/architecture.md:697）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ
- [x] ブラウザ向けのESMを保っているか？（根拠：docs/architecture.md:10）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ
- [x] Node.js v22未満での運用に変わらないか？（根拠：docs/architecture.md:9）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ
- [x] i18nextの関連ライブラリの版がずれていないか？（根拠：docs/architecture.md:682）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ
- [x] 50言語の動的ロードが壊れないか？（根拠：docs/architecture.md:19）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ
- [x] Vanilla JS構成が崩れないか？（根拠：docs/architecture.md:694）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ
- [x] localStorage直接保存が崩れないか？（根拠：docs/architecture.md:695）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ
- [x] Vanilla CSS構成が崩れないか？（根拠：docs/architecture.md:698）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ
- [x] LPの{{var}}展開が壊れないか？（根拠：docs/architecture.md:699）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ
- [x] 認証追加で利用者情報を持たないか？（根拠：docs/architecture.md:700）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ
- [x] DB追加でサーバー保存が生じないか？（根拠：docs/architecture.md:701）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ
- [x] esbuildの版や更新方針が変わっていないか？（根拠：docs/architecture.md:685）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ
- [x] esbuildでESM bundleを生成できるか？（根拠：docs/architecture.md:274）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ
- [x] 50言語のLPとプライバシー頁を生成できるか？（根拠：docs/architecture.md:591）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ
- [x] 翻訳JSONの構造とキーがずれないか？（根拠：docs/architecture.md:636）: 翻訳JSONから使わなくなったキーだけを50言語そろえて消し、validate:i18n で構造を確かめる
- [x] Playwrightの版や用途が想定から外れないか？（根拠：docs/architecture.md:686）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ
- [x] PlaywrightでLP画像を生成できるか？（根拠：docs/architecture.md:593）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ
- [x] Pyodideがvendor固定から外れないか？（根拠：docs/architecture.md:687）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ
- [x] CodeMirror各依存が6.xから外れないか？（根拠：docs/architecture.md:678）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ
- [x] 初回約50MB取得で起動不能にならないか？（根拠：docs/architecture.md:664）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ
- [x] 動的サーバー依存で静的配信不能にならないか？（根拠：docs/architecture.md:666）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ
- [x] 既存のHTTPS転送から外れていないか？（根拠：docs/architecture.md:584）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ
- [x] 公開サービスの状態をsystemctlで確かめられるか？（根拠：docs/architecture.md:584）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ
- [x] 公開サービスが外部の3000番を開けないか？（根拠：docs/architecture.md:584）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ
- [x] 本体の依存とPyodideを使える配信になっているか？（根拠：docs/architecture.md:584）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ
- [x] 配信版に開発物やGit履歴が混ざらないか？（根拠：docs/architecture.md:584）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ
- [x] 本番のアクセスログが従来の場所に残るか？（根拠：docs/architecture.md:584）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ
- [x] 試験で本番アクセスログを汚さないか？（根拠：docs/architecture.md:584）: テストは従来どおり別のログの場所を使う（helpers.js は変えない）
- [x] 未試験版や再起動前の版が公開されないか？（根拠：docs/architecture.md:584）: 依存・ビルド・配信の方式は変えない。bundle は npm run build で作り直すだけ

#### D. UX方針

- [x] 選択範囲の紫色とテーマ指定が失われないか？（根拠：docs/functional-design.md:80）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] CodeMirror 6で行番号や色分けが消えないか？（根拠：docs/functional-design.md:77）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 入力のたびにコードが自動保存されるか？（根拠：docs/functional-design.md:81）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 保存コードの有無で復元と初期値を誤らないか？（根拠：docs/functional-design.md:82）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 実行中表示とボタン無効化が欠けないか？（根拠：docs/functional-design.md:87）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] Pyodide読込中の案内が消えないか？（根拠：docs/functional-design.md:88）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] print結果が出力エリアから消えないか？（根拠：docs/functional-design.md:89）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] inputがブラウザの入力欄を開かなくならないか？（根拠：docs/functional-design.md:90）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] inputの文言がpromptへ渡らないか？（根拠：docs/functional-design.md:91）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] input取消時にEOFErrorにならないか？（根拠：docs/functional-design.md:92）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 対応9エラーの日本語訳が欠けないか？（根拠：docs/functional-design.md:97）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] エラー行番号の案内形式が崩れないか？（根拠：docs/functional-design.md:98）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] エラー行のピンク強調がずれないか？（根拠：docs/functional-design.md:99）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 英語エラーを折りたたみで確認できるか？（根拠：docs/functional-design.md:100）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 子ども向け訳に漢字が混ざらないか？（根拠：docs/functional-design.md:102）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] エラーに問題箇所と直し方が出るか？（根拠：docs/functional-design.md:104）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] エラー説明が専門用語だけにならないか？（根拠：docs/functional-design.md:105）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 11のおてほんと難易度順が崩れないか？（根拠：docs/functional-design.md:110）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] おてほんのScratch対応コメントが消えないか？（根拠：docs/functional-design.md:122）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] おてほん選択で既存コードを無断上書きしないか？（根拠：docs/functional-design.md:123）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 共有URLのハッシュ生成とコピーが壊れないか？（根拠：docs/functional-design.md:127）: 共有URLのハッシュ生成とコピー（share-btn）は残す
- [x] 初回バナーを表示し閉じられるか？（根拠：docs/functional-design.md:132）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] Heroのマスコットの動きが失われないか？（根拠：docs/functional-design.md:40）: 該当なし（LP・検索向けの生成物（index.html.tpl・build-lp）は変えない）
- [x] LPの4特徴カードが欠けないか？（根拠：docs/functional-design.md:42）: 該当なし（LP・検索向けの生成物（index.html.tpl・build-lp）は変えない）
- [x] コード例3件のコードと出力が崩れないか？（根拠：docs/functional-design.md:43）: 該当なし（LP・検索向けの生成物（index.html.tpl・build-lp）は変えない）
- [x] 使い方3ステップの順序を誤らないか？（根拠：docs/functional-design.md:44）: 該当なし（LP・検索向けの生成物（index.html.tpl・build-lp）は変えない）
- [x] 保護者向けの安心3項目が欠けないか？（根拠：docs/functional-design.md:45）: 該当なし（LP・検索向けの生成物（index.html.tpl・build-lp）は変えない）
- [x] CTAのオレンジ色とパルスが失われないか？（根拠：docs/functional-design.md:46）: 該当なし（LP・検索向けの生成物（index.html.tpl・build-lp）は変えない）
- [x] SEOの3設定が生成HTMLから欠けないか？（根拠：docs/functional-design.md:47）: 該当なし（LP・検索向けの生成物（index.html.tpl・build-lp）は変えない）
- [x] 動きを減らす設定が無視されないか？（根拠：docs/functional-design.md:48）: 該当なし（LP・検索向けの生成物（index.html.tpl・build-lp）は変えない）
- [x] アプリの上下構成とnoindexが崩れないか？（根拠：docs/functional-design.md:52）: アプリの上下構成は変えず、操作欄のボタンが減るだけ
- [x] ヘッダー・固定高エディタ・操作欄が崩れないか？（根拠：docs/functional-design.md:59）: 操作欄から help・issue・live のボタンが消える。ヘッダーとエディタは変えない
- [x] 出力欄と初回バナーの順序が崩れないか？（根拠：docs/functional-design.md:66）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 初めて開く子のブラウザの第一希望が反映されるか？（根拠：docs/functional-design.md:196）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 開始ボタンの文言が選んだ言語に合っているか？（根拠：docs/functional-design.md:196）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 言語変更で入力や実行結果が消えないか？（根拠：docs/functional-design.md:219）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 言語を明示したURLがブラウザ設定で上書きされないか？（根拠：docs/functional-design.md:212）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 言語別トップとプライバシーが50言語あるか？（根拠：docs/functional-design.md:212）: 該当なし（LP・検索向けの生成物（index.html.tpl・build-lp）は変えない）
- [x] 練習直開きの言語優先順を誤らないか？（根拠：docs/functional-design.md:213）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 自動判定の言語を保存してしまわないか？（根拠：docs/functional-design.md:213）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 未設定の質問送信ボタンが現れないか？（根拠：docs/functional-design.md:214）: 質問送信ボタン（help-btn）そのものを消すので、現れない
- [x] 初回応答と練習画面の言語が食い違わないか？（根拠：docs/functional-design.md:218）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 起動から再読込までのブラウザ試験が抜けないか？（根拠：docs/functional-design.md:220）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる
- [x] 言語判定にOS設定や位置情報を使っていないか？（根拠：docs/functional-design.md:212）: 消すのは3機能の要素・処理だけで、この項目の仕組みには触れない。最終レビューで試しのサーバーと npm test で確かめる

## 作業ログ

- ブランチ: tn/2027年1月2日-Jobに効かない機能を消したい（わからない！・ライブ共有・Send-Issue） / 作業場所: /home/exedev/worktrees/online-python-tn-2027年1月2日-Jobに効かない機能を消したい（わからない！・ライブ共有・Send-Issue）
- 2027-01-02：3機能を削除。`server.js` 566→221行、`src/main.js` 950→689行、`src/liveShare.js`・`src/liveChat.js` 削除、`app/style.css` 316行減、50言語から24キー削除（`helpTranslate` は残す）。`src/editor.js` の外部リスナーと読み取り専用の設定（見守り画面だけが使用）も削除。
- 2027-01-02：`test/help-disabled.test.js` を削除し、`test/removed-features.test.js`（3つのボタンが出ない・/api/live と /api/help が404）を追加。`npm test` 41件合格、`npm run validate:i18n` 合格（警告48件は main と同じ `app.languageMenu` 未訳）。
- 2027-01-02：試しのサーバー（port 3900）で 375px・日本語と 1200px・英語を Playwright で操作。`prnt("hi")` → 母語の説明と1行目のハイライト → 直して `hi` → きょうゆうでURLコピー、を確認。ライブのボタン0件（本番は1件）、コンソールのエラー0件。おてほんの選択肢が1件しか数えられないのは本番も同じ（今回の変更と無関係、未調査）。
- 2027-01-02：`/krug`・`/robin`・`user-operation-review.md` を読み、`docs/functional-design.md` に「練習画面から外した機能」と AIレビュー（使いやすさ／デザイン）を記録。
