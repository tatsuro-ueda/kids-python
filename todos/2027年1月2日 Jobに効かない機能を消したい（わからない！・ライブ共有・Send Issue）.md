---
status: in-progress
format: rough-dev
devStage: brainstorming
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

> 状態：計画承認済み・実装前
> 次のゲート：（AIエージェント）Spec を固める（設計レビューを通し、app/index.html から3機能の要素を消す）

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
- レビュー結果: 未実施
- 未通過時の扱い: 実装へ進まず Spec または Discussion へ戻す

## 作業ログ

- ブランチ: tn/2027年1月2日-Jobに効かない機能を消したい（わからない！・ライブ共有・Send-Issue） / 作業場所: /home/exedev/worktrees/online-python-tn-2027年1月2日-Jobに効かない機能を消したい（わからない！・ライブ共有・Send-Issue）
