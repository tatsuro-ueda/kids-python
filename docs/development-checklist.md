---
status: latest
dateCreated: 2026-09-22
dateModified: 2026-12-29
checklist_provenance: {"body_sha256": "3ee1d805d579fc33e95f33872147fe0b471b86eb79ddecf4302ea19144c54200", "fingerprint": "8683f398915de53d78100f6ad36865d90d3debe17875bf2c71d44fc5762a8232", "provider": "exe-llm", "source_sha256": {"docs/architecture.md": "bbc1d74b16c245eed387c6973a47bc1a9b3fa2742666780f02b25c0043ad0e6f", "docs/functional-design.md": "1b1e55a9966dac15d3f5ddf733d5bb5e8cf9cfd6c8866b018bb2f9a7432e0f55"}, "version": 3}
---

# 開発チェックリスト

誤りに気づくためのトリガーです。引っかかったら根拠のdocsと対応するtestsを確認してください。対象外の章は理由を付けて扱ってください。

## サイト共通の物差し

**読むとき** 画面の幅・色・文字・操作語・動き・画像、言語メニューの寸法や練習ボタン、狭い画面での表示を変える

- [ ] 背景が指定配色とドット柄から外れないか？（根拠：docs/functional-design.md:139）
- [ ] ボタンと枠の角丸・色・太さが崩れないか？（根拠：docs/functional-design.md:141）
- [ ] マスコットの表示寸法や動きが変わらないか？（根拠：docs/functional-design.md:142）
- [ ] 子ども向け操作語が漢字表記にならないか？（根拠：docs/functional-design.md:144）
- [ ] LP見出しと特徴カードの装飾が失われないか？（根拠：docs/functional-design.md:145）
- [ ] 特徴カードのホバー反応が失われないか？（根拠：docs/functional-design.md:146）
- [ ] 動きを減らすOS設定が無視されないか？（根拠：docs/functional-design.md:147）
- [ ] 本文幅や余白、行間、本文色が崩れないか？（根拠：docs/functional-design.md:224）
- [ ] 狭い画面でマスコットが見切れないか？（根拠：docs/functional-design.md:224）
- [ ] コード欄の横スクロールがページ全体に広がらないか？（根拠：docs/functional-design.md:224）
- [ ] 言語メニューの外観と44px操作域が崩れないか？（根拠：docs/functional-design.md:225）
- [ ] 練習用ボタンが狭幅や英語で切れないか？（根拠：docs/functional-design.md:225）
- [ ] 指定幅・言語・各ページの確認が抜けないか？（根拠：docs/functional-design.md:226）

## A. アーキテクチャ

**読むとき** 実行・保存・共有・表示、言語判定・URL・キャッシュ、翻訳・お手本、配信・計測・検索の処理や安全性を変える

- [ ] UIがServiceを通らず処理を抱えていないか？（根拠：docs/architecture.md:133）
- [ ] UIからData層へ直接アクセスしていないか？（根拠：docs/architecture.md:133）
- [ ] 実行や翻訳の制御がService層から漏れないか？（根拠：docs/architecture.md:134）
- [ ] Service層がDOMを直接操作していないか？（根拠：docs/architecture.md:134）
- [ ] Data層にビジネスロジックが入っていないか？（根拠：docs/architecture.md:135）
- [ ] 画面のコードがRunnerまで届くか？（根拠：docs/architecture.md:179）
- [ ] Pythonコードがブラウザ外で実行されないか？（根拠：docs/architecture.md:180）
- [ ] 正常終了時の標準出力が画面に出るか？（根拠：docs/architecture.md:183）
- [ ] Pythonエラーが利用言語で表示されるか？（根拠：docs/architecture.md:188）
- [ ] エラー行が正しく強調表示されるか？（根拠：docs/architecture.md:192）
- [ ] 共有操作でコード入りURLをコピーできるか？（根拠：docs/architecture.md:209）
- [ ] 共有URLのコードがエディタへ復元されるか？（根拠：docs/architecture.md:217）
- [ ] 言語の指定がないときも英語で開くか？（根拠：docs/architecture.md:224）
- [ ] トップの言語判定で重みと順序を誤らないか？（根拠：docs/architecture.md:224）
- [ ] 自動言語応答でキャッシュが言語混在しないか？（根拠：docs/architecture.md:224）
- [ ] 言語別URLから練習画面へ言語を引き継ぐか？（根拠：docs/architecture.md:224）
- [ ] 練習画面の言語優先順位が崩れないか？（根拠：docs/architecture.md:228）
- [ ] ar・fa・ur・heが右書きで表示されるか？（根拠：docs/architecture.md:240）
- [ ] 編集コードがpython-editor-codeへ残るか？（根拠：docs/architecture.md:334）
- [ ] 選択言語がpreferred-langへ残るか？（根拠：docs/architecture.md:335）
- [ ] 閉じたバナーが再表示されないか？（根拠：docs/architecture.md:336）
- [ ] 共有コードがサーバーへ永続保存されないか？（根拠：docs/architecture.md:337）
- [ ] サンプルも言語別の静的JSONで配っているか？（根拠：docs/architecture.md:339）
- [ ] 翻訳を静的JSONとして配っているか？（根拠：docs/architecture.md:338）
- [ ] 利用者の保存先がlocalStorage以外に増えていないか？（根拠：docs/architecture.md:365）
- [ ] 共有URLでコードを自己バックアップできるか？（根拠：docs/architecture.md:365）
- [ ] 保存対象がコードだけで5MBを超えないか？（根拠：docs/architecture.md:556）
- [ ] 実行・保存コードがサーバーへ送られないか？（根拠：docs/architecture.md:485）
- [ ] 明示操作なしに共有URLを生成しないか？（根拠：docs/architecture.md:486）
- [ ] 実行中のPythonが外部へ通信できないか？（根拠：docs/architecture.md:471）
- [ ] Pythonがブラウザの外のOSを操作できないか？（根拠：docs/architecture.md:472）
- [ ] Pythonからブラウザ外へアクセスできないか？（根拠：docs/architecture.md:470）
- [ ] EU圏のHTMLにGAタグが入らないか？（根拠：docs/architecture.md:494）
- [ ] GAの広告保存・個人化が拒否されるか？（根拠：docs/architecture.md:495）
- [ ] 測定ID未設定でもGAタグが出ないか？（根拠：docs/architecture.md:496）
- [ ] 壊れた共有コードで例外画面にならないか？（根拠：docs/architecture.md:501）
- [ ] 未対応言語が読み込みパスに使われないか？（根拠：docs/architecture.md:502）
- [ ] Pyodide読込中もUIと準備表示が出るか？（根拠：docs/architecture.md:525）
- [ ] Pyodide準備前に実行できてしまわないか？（根拠：docs/architecture.md:532）
- [ ] LPと一緒にアプリ本体まで検索対象にならないか？（根拠：docs/architecture.md:607）
- [ ] robots.txtが英語LPまで除外しないか？（根拠：docs/architecture.md:623）
- [ ] 全言語LPのhreflang相互参照が欠けないか？（根拠：docs/architecture.md:612）
- [ ] LPのJSON-LDとOG情報が欠けないか？（根拠：docs/architecture.md:613）
- [ ] 対応ブラウザでWASMとES2020が動くか？（根拠：docs/architecture.md:663）
- [ ] Python 3.12のPyodide環境を維持するか？（根拠：docs/architecture.md:11）

## B. 配置・責務分担

**読むとき** ページ・処理・翻訳・画像・配布物・設計書の置き場や、サーバーと各部品の役割を変える

- [ ] app配下のHTML・CSS・bundleの配置が崩れないか？（根拠：docs/architecture.md:306）
- [ ] LPとアプリのHTML・CSS配置が混ざらないか？（根拠：docs/functional-design.md:163）
- [ ] main.jsとeditor.jsの責務が混ざらないか？（根拠：docs/architecture.md:310）
- [ ] runner.jsに翻訳の処理が混ざらないか？（根拠：docs/architecture.md:312）
- [ ] errors.jsに保存の処理が混ざらないか？（根拠：docs/architecture.md:314）
- [ ] おてほん取得がsamples.js以外へ漏れないか？（根拠：docs/architecture.md:316）
- [ ] 翻訳とおてほんの言語別配置が崩れないか？（根拠：docs/architecture.md:292）
- [ ] Pyodide配布物がvendor配下から外れないか？（根拠：docs/architecture.md:350）
- [ ] 開発ツールをscriptsの外に置いていないか？（根拠：docs/architecture.md:294）
- [ ] 生成画像がassets/screenshotsから外れないか？（根拠：docs/architecture.md:271）
- [ ] snake.pngとogp.pngの置き場を間違えていないか？（根拠：docs/functional-design.md:183）
- [ ] 画像や設計文書が所定の場所から外れないか？（根拠：docs/architecture.md:295）
- [ ] 共通のprivacy.htmlの出力先が変わらないか？（根拠：docs/architecture.md:270）
- [ ] 言語別LPが各言語のフォルダに出力されるか？（根拠：docs/architecture.md:269）
- [ ] 開発用静的サーバーに別責務が混ざらないか？（根拠：docs/functional-design.md:167）

## C. 開発規約

**読むとき** 実装・テスト・仕様書・開発手順を直すときは毎回読む。依存・言語の読込・生成・配信、個人情報や試験時の通信も含む

- [ ] 独立した型システムを持ち込んでいないか？（根拠：docs/architecture.md:697）
- [ ] ブラウザ向けのESMを保っているか？（根拠：docs/architecture.md:10）
- [ ] Node.js v22未満での運用に変わらないか？（根拠：docs/architecture.md:9）
- [ ] i18nextの関連ライブラリの版がずれていないか？（根拠：docs/architecture.md:682）
- [ ] 50言語の動的ロードが壊れないか？（根拠：docs/architecture.md:19）
- [ ] Vanilla JS構成が崩れないか？（根拠：docs/architecture.md:694）
- [ ] localStorage直接保存が崩れないか？（根拠：docs/architecture.md:695）
- [ ] Vanilla CSS構成が崩れないか？（根拠：docs/architecture.md:698）
- [ ] LPの{{var}}展開が壊れないか？（根拠：docs/architecture.md:699）
- [ ] 認証追加で利用者情報を持たないか？（根拠：docs/architecture.md:700）
- [ ] DB追加でサーバー保存が生じないか？（根拠：docs/architecture.md:701）
- [ ] esbuildの版や更新方針が変わっていないか？（根拠：docs/architecture.md:685）
- [ ] esbuildでESM bundleを生成できるか？（根拠：docs/architecture.md:274）
- [ ] 50言語のLPとプライバシー頁を生成できるか？（根拠：docs/architecture.md:591）
- [ ] 翻訳JSONの構造とキーがずれないか？（根拠：docs/architecture.md:636）
- [ ] Playwrightの版や用途が想定から外れないか？（根拠：docs/architecture.md:686）
- [ ] PlaywrightでLP画像を生成できるか？（根拠：docs/architecture.md:593）
- [ ] Pyodideがvendor固定から外れないか？（根拠：docs/architecture.md:687）
- [ ] CodeMirror各依存が6.xから外れないか？（根拠：docs/architecture.md:678）
- [ ] 初回約50MB取得で起動不能にならないか？（根拠：docs/architecture.md:664）
- [ ] 動的サーバー依存で静的配信不能にならないか？（根拠：docs/architecture.md:666）
- [ ] 既存のHTTPS転送から外れていないか？（根拠：docs/architecture.md:584）
- [ ] 公開サービスの状態をsystemctlで確かめられるか？（根拠：docs/architecture.md:584）
- [ ] 公開サービスが外部の3000番を開けないか？（根拠：docs/architecture.md:584）
- [ ] 本体の依存とPyodideを使える配信になっているか？（根拠：docs/architecture.md:584）
- [ ] 配信版に開発物やGit履歴が混ざらないか？（根拠：docs/architecture.md:584）
- [ ] 本番のアクセスログが従来の場所に残るか？（根拠：docs/architecture.md:584）
- [ ] 試験で本番アクセスログを汚さないか？（根拠：docs/architecture.md:584）
- [ ] 未試験版や再起動前の版が公開されないか？（根拠：docs/architecture.md:584）

## D. UX方針

**読むとき** 表示や操作、案内・エラー、言語の判定や切替、共有・入力保持・検索結果を変える。裏側の変更も含む

- [ ] 選択範囲の紫色とテーマ指定が失われないか？（根拠：docs/functional-design.md:80）
- [ ] CodeMirror 6で行番号や色分けが消えないか？（根拠：docs/functional-design.md:77）
- [ ] 入力のたびにコードが自動保存されるか？（根拠：docs/functional-design.md:81）
- [ ] 保存コードの有無で復元と初期値を誤らないか？（根拠：docs/functional-design.md:82）
- [ ] 実行中表示とボタン無効化が欠けないか？（根拠：docs/functional-design.md:87）
- [ ] Pyodide読込中の案内が消えないか？（根拠：docs/functional-design.md:88）
- [ ] print結果が出力エリアから消えないか？（根拠：docs/functional-design.md:89）
- [ ] inputがブラウザの入力欄を開かなくならないか？（根拠：docs/functional-design.md:90）
- [ ] inputの文言がpromptへ渡らないか？（根拠：docs/functional-design.md:91）
- [ ] input取消時にEOFErrorにならないか？（根拠：docs/functional-design.md:92）
- [ ] 対応9エラーの日本語訳が欠けないか？（根拠：docs/functional-design.md:97）
- [ ] エラー行番号の案内形式が崩れないか？（根拠：docs/functional-design.md:98）
- [ ] エラー行のピンク強調がずれないか？（根拠：docs/functional-design.md:99）
- [ ] 英語エラーを折りたたみで確認できるか？（根拠：docs/functional-design.md:100）
- [ ] 子ども向け訳に漢字が混ざらないか？（根拠：docs/functional-design.md:102）
- [ ] エラーに問題箇所と直し方が出るか？（根拠：docs/functional-design.md:104）
- [ ] エラー説明が専門用語だけにならないか？（根拠：docs/functional-design.md:105）
- [ ] 11のおてほんと難易度順が崩れないか？（根拠：docs/functional-design.md:110）
- [ ] おてほんのScratch対応コメントが消えないか？（根拠：docs/functional-design.md:122）
- [ ] おてほん選択で既存コードを無断上書きしないか？（根拠：docs/functional-design.md:123）
- [ ] 共有URLのハッシュ生成とコピーが壊れないか？（根拠：docs/functional-design.md:127）
- [ ] 初回バナーを表示し閉じられるか？（根拠：docs/functional-design.md:132）
- [ ] Heroのマスコットの動きが失われないか？（根拠：docs/functional-design.md:40）
- [ ] LPの4特徴カードが欠けないか？（根拠：docs/functional-design.md:42）
- [ ] コード例3件のコードと出力が崩れないか？（根拠：docs/functional-design.md:43）
- [ ] 使い方3ステップの順序を誤らないか？（根拠：docs/functional-design.md:44）
- [ ] 保護者向けの安心3項目が欠けないか？（根拠：docs/functional-design.md:45）
- [ ] CTAのオレンジ色とパルスが失われないか？（根拠：docs/functional-design.md:46）
- [ ] SEOの3設定が生成HTMLから欠けないか？（根拠：docs/functional-design.md:47）
- [ ] 動きを減らす設定が無視されないか？（根拠：docs/functional-design.md:48）
- [ ] アプリの上下構成とnoindexが崩れないか？（根拠：docs/functional-design.md:52）
- [ ] ヘッダー・固定高エディタ・操作欄が崩れないか？（根拠：docs/functional-design.md:59）
- [ ] 出力欄と初回バナーの順序が崩れないか？（根拠：docs/functional-design.md:66）
- [ ] 初めて開く子のブラウザの第一希望が反映されるか？（根拠：docs/functional-design.md:196）
- [ ] 開始ボタンの文言が選んだ言語に合っているか？（根拠：docs/functional-design.md:196）
- [ ] 言語変更で入力や実行結果が消えないか？（根拠：docs/functional-design.md:219）
- [ ] 言語を明示したURLがブラウザ設定で上書きされないか？（根拠：docs/functional-design.md:212）
- [ ] 言語別トップとプライバシーが50言語あるか？（根拠：docs/functional-design.md:212）
- [ ] 練習直開きの言語優先順を誤らないか？（根拠：docs/functional-design.md:213）
- [ ] 自動判定の言語を保存してしまわないか？（根拠：docs/functional-design.md:213）
- [ ] 未設定の質問送信ボタンが現れないか？（根拠：docs/functional-design.md:214）
- [ ] 初回応答と練習画面の言語が食い違わないか？（根拠：docs/functional-design.md:218）
- [ ] 起動から再読込までのブラウザ試験が抜けないか？（根拠：docs/functional-design.md:220）
- [ ] 言語判定にOS設定や位置情報を使っていないか？（根拠：docs/functional-design.md:212）
