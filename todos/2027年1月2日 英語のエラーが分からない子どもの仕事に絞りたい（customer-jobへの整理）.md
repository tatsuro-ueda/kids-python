---
status: in-progress
format: rough-dev
devStage: implementing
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

- [ ] docs/customer-job.md が「英語のエラーが分からない」Job 1つで100行以下になり、test/error-messages.test.js が全言語のエラー文の有無と訳し忘れを検査して、その結果を本人に見せた

### 検証

- 検証方式: `hybrid`
- 検証コマンド: `npm test`、`wc -l docs/customer-job.md`、`grep -rn "customer-problems\|SM[0-9]\|Switch Timeline" docs/ CLAUDE.md`
- 手動確認: 本人が `docs/customer-job.md` の冒頭の Job の1文と「できた」の確かめ方を読む。
- 成功条件: 上の完了条件。
- 試す: 1言語の `error.nameNotDefined` を消すと基準Aが落ちることを見る（確認後に戻す）。
- 別の目: テストの追加だけで道具は変えないため省く。
- 再実行ルール: 実装中は新しいテストだけを回し、固めたあとに `npm test` 全体を1回回す。コードを変えたら再実行する。
- 未実施時の扱い: 完了処理を止め、未確認の内容を残す。

## 作業ログ

- ブランチ: tn/2027年1月2日-英語のエラーが分からない子どもの仕事に絞りたい（customer-jobへの整理） / 作業場所: /home/exedev/worktrees/online-python-tn-2027年1月2日-英語のエラーが分からない子どもの仕事に絞りたい（customer-jobへの整理）
- 2027-01-02：`git mv` で `docs/customer-job.md` へ改名し、596行→94行（Bob Moesta式の7節）に書き直した。SM1〜SM11 の番号はすべて残した。参照は `CLAUDE.md:12`・`docs/functional-design.md:188` を付け替えた。
- 2027-01-02：`test/error-messages.test.js` を追加（基準A・B・C、9件）。全50言語で24種＋分からないエラーの文がそろい、英語のままの文は0件だった。`npm test` 39件すべて合格。
- 試す：hi の `error.nameNotDefined` を消す／fr の `error.divisionByZero` を英語にする／`invalid syntax` の型を壊す → A・B・C がそれぞれ落ちることを確かめ、元に戻した。
- Mermaid 図の描画は、この台に mmdc が無いため未確認（図は flowchart 4つの箱だけ）。
- 2027-01-02：本人「いつものボブ前スタ式でいいよ」を受け、Job の3層・Struggling Moment・Four Forces・Switch Timeline・Competing Solutions・できたの確かめ方・Job の外、の7節に組み直した。
