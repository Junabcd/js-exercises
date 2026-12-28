# AI 利用記録 (ch10/ex01)

## 2026-12-17: sets.cjs / stats.cjs の export とビルドエラーについて質問

- **利用 AI**: Claude Code (Claude Opus 5.5)
- **プロンプト**:
  > sets.cjsでexportをしてモジュールとして使えるようにってことだが、何をexportするの？AbstractSetでいいの？
- **AI の回答概要**:
  - index.cjs が `require(...).BitSet` で取り出しているので、export するのは BitSet。親クラスは export 不要。
  - 当時の stats.cjs は 10.1 節の IIFE 版で何も export していないこと、`require("stats.cjs")` は `./` がないと `node_modules` から探されて `Module not found` になることを指摘された。

- **プロンプト**:
  > stats.cjsってこれのこと？ (10.2.1 節の `exports.mean = ...` 版のコードを貼り付け)
- **AI の回答概要**:
  - そのとおり。Node ではファイルごとにスコープが分かれるので、`sum` / `square` は IIFE なしでも非公開になる。`module.exports = { ... }` 形式でもよい。

- **プロンプト**:
  > これなんかした方がいい？ (`npm i -D webpack webpack-cli` 後の `16 vulnerabilities` の出力を貼り付け)
- **AI の回答概要**:
  - 大半は既存の開発ツール (vitest, vite, eslint, serve) 由来で、ローカル学習用途なら実害はほぼない。
  - 対応するなら `npm audit fix` のみ。`--force` は ESLint のメジャー更新を伴うので避ける。

- **プロンプト**:
  > (`'import' and 'export' may appear only with 'sourceType: module'` のエラーを貼り付け) どういうエラー？
- **AI の回答概要**:
  - `.cjs` は CommonJS として解析されるため、ES Module の `export` 構文は使えない。10.2 節の `exports.xxx = ...` に揃える必要がある。

- **プロンプト**:
  > classをexportsってできるの？
  > 1でconst BitSet = exports.BitSetでいいってこと？
- **AI の回答概要**:
  - クラスも値 (関数) なのでプロパティに代入できる。定義後に代入する方法と、クラス式を直接代入する方法がある。
  - 代入の向きが逆で、正しくは `exports.BitSet = BitSet`。`const BitSet = require(...).BitSet` は使う側の書き方。

- **プロンプト**:
  > npx webpack --mode=none ./ch10/ex01/index.cjs -o ./ch10/ex01/dist
  > これって結果上書きされるから失敗したやつ消さなくても大丈夫？
- **AI の回答概要**:
  - 消さなくてよい。ただし none / development ではエラー時も main.js が出力されることがある (`optimization.emitOnErrors`)。
  - 3 つの mode も同じ `main.js` に上書きし合うので、`-o ./ch10/ex01/dist/none` のように出力先を分けるとよい。

- **備考**: 考え方・エラーの読み方・ツールの使い方の解説のみ。sets.cjs / stats.cjs / index.cjs のコードは自分で書いた。

## 2026-12-28: Webpack の各 mode の出力の読み方を質問

- **利用 AI**: Claude Code (Claude Opus 5.5)
- **プロンプト**:
  > 結果が差異ありすぎて結局何を聞きたいのかよくわかっていないけど、ヒントある？
- **AI の回答概要**:
  - p.276 上のコードは「`modules` オブジェクト + 関数で包んだ各モジュール + 自作 `require`」という手書きバンドラーの骨格。各 mode がこの骨格とどう違うかを見ればよい。
  - 観点として、モジュール表のキー、`require` に当たる関数、コードの形 (そのまま / 文字列 / 変形)、コメントと変数名、未使用クラスの有無を提示された。

- **プロンプト**:
  > noneの場合はほとんど変わらない？exportsにクラスとかをはきだして、素直にimportしている印象を受ける。
  > _webpack_moduleの引数に登録されて、その引数に応じて呼び出している？
- **AI の回答概要**:
  - none は見本に一番近い。ただしモジュール表は番号をキーにした配列で、各モジュールは即時実行ではなく `__webpack_require__(id)` で初回に呼ばれてキャッシュされる。index.cjs は表の外に置かれている。
  - `__webpack_modules__` は関数ではなく配列で、`__webpack_require__` が `module.exports` を引数として各モジュールの関数に渡している。
  - CommonJS で使っているのは `import` ではなく `require` であると訂正された。

- **プロンプト**:
  > developmentだとeval関数使って何かを行っている感じかな？配列とかでもないし、関数？
  > ブラウザのdevtoolで使用できるよっていうことと、fileがoutputされているってことなのかな？そうするとデバッグ目線では嬉しいの？あと、それとevalが何か関係している？
  > つまり、devtoolで別々のファイルとして表示されるように、eval関数を使用して、sourceURLとして出力しているということ？
- **AI の回答概要**:
  - development の `__webpack_modules__` はファイルパスをキーにしたオブジェクト (メソッド短縮記法)。各モジュールのコードは文字列として `eval` で実行される。
  - 出力ファイルは main.js の 1 つだけ。`eval` するコードに `//# sourceURL=...` で名前を付けることで、DevTools 上で元のファイルごとに分かれて見え、エラー位置やブレークポイントを元のファイル名と行番号で扱える。

- **プロンプト**:
  > productionは関数式1本というシンプルな形になっているのかな？
  > 関数とか全部1文字の英数になっている？これって難読化？
- **AI の回答概要**:
  - 全体を IIFE で包むのは none / development も同じ。1 行に詰められているだけで、整形すると骨格は none とほぼ同じ。
  - 名前の短縮は難読化ではなく圧縮 (minify / mangle) の一部で、目的はサイズ削減。

- **プロンプト**:
  > 短くできないのって、短くしたら外から読めるようにするための処理が必要になってしまうってこと？
  > 使用されていないコードが消されているってどう確かめればいいんだろう？
  > ∉これって集合じゃないって意味？
- **AI の回答概要**:
  - スコープ内のローカル名は安全に短くできるが、組み込みの名前やプロパティ名は外部や実行時に参照される可能性があるので変えない。`exports.BitSet` は bundle 内の利用箇所を Webpack が把握しているので `q` に変えられる。
  - 名前が変わらない文字列 (`∉`、`≤`、`member`、`stddev` など) を none と production で検索して比べる、`class` の数を比べる、別ファイルで未使用クラスを使うようにしてビルドし直す、という確認方法を提示された。
  - `∉` は「〜の要素ではない」という意味の記号。

- **備考**: 出力の読み方と観点のヒントをもらったのみ。各 mode の差異の記述 (index.md) は自分でまとめる。
