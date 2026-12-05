# AI 利用記録 (ch09/ex06)

## 2026-12-03: 例 9-6 の `TypedMap` の仕組みと、合成 (コンポジション) での書き換えについて質問

- **利用 AI**: Claude Code (Claude Opus 5.5)
- **プロンプト** (順に入力したもの):
  1. 問題9.6でそもそもMapとは違うところってキーと値の型をチェックしてるところだけ？
  2. あれ、なんで例の9-6のコード知ってるんだ？
  3. そもそも例 9-6 の TypedMapが何をしているかよくわからない。entriesを指定して型チェックをする時点で、型チェックをしているのに、setでまた型チェックが行われているのがよくわからない。
  4. じゃあ、TypedMapを合成で書く場合はclass TypedMapを作成してコンストラクターでMapを生成、その時に引数を3つ渡す。そのあとにentriesのチェックとsetのチェックを書く？
  5. class TypedMapで最初に3つの引数分を作りたいけど、constructor(keyType, valueType, entries)って書いて{ this.map = new Map(); }みたいに書くさいにthis.keyType と this.valueType を設定するの？
  6. えー、クロージャー使うの？
  7. this.#Map = this.Mapにしてsetを通るようにすれば、型チェックが走るから外から変えるのを防げるってこと？
  8. TypedMap の set (m.set(...)) しかなくなるから、結果的に型チェックが必ず走って防げるってことでしょ？
  9. keyTypeとかも隠す場合って、それ用にset作らなきゃいけなくなるよね？
  10. (自作のプライベートフィールド宣言とコンストラクタを貼り付けて) あれ、この書き方間違っている？宣言したそれぞれのプライベートフィールドが読み取られないみたいになってそう
  11. 「空の Map を作り、entries を 1 件ずつ自分の set で追加する」これってもしかして、for文で中身を1件ずつset(key,value)で渡すってこと？
  12. setってコンストラクターの後に書いてもコンストラクターの中で使用できる？
  13. setに関してはほぼ例の9-6だよね？
  14. return super.set(key, value)に関しては#mapの方を返すんじゃないの？
  15. 間違えた、this.#mapってこと？
  16. え、なんでthisなのかわからん。thisってsetの中で書くと結局何を返しているの？setしたものを返したいのにどこでセットしてることになるの？
  17. 「② this.#map.set("a", 1) … ここで中の Map にデータが入る ← セット」これ例の9-6にはない処理だから自分で書けってこと？
  18. entriesでk,vに分割して、setしようと思ったんだけど、this#map.set(k,v)でいいんだっけ？
  19. entriesにキーだけのものを渡したりしたら値はundefinedになって型チェックでひっかかる？
  20. this.#map.set(key, value);ってTypedMapのsetを呼んでいて、return thisでTypedMapを返しているってこと？
  21. this.setだと無限ループになっちゃう？
  22. entriesの渡し方って[["",""]]のように書くの？
  23. これを["",""]にするとエラーになる？
  24. TypedMapでsetを呼び出してsetをしたものをEqualでテストしたいんだけど、m.setでセットしてmを比較してもエラーになる。
  25. え、getをかかないとだめなの？
  26. (自作の `get()` のコードを貼り付けて) これをhas、delete、clear、sizeで書けばいいの？
  27. (MDN の Map 風オブジェクトの説明を貼り付けて) こんなにあるの？
  28. (自作の `get(key)` のコードを貼り付けて) こういう感じでどんどん書いていくってこと？
  29. getOrInsert(key, defaultValue)とかもあるよね？
  30. console.log(typeof new Map().getOrInsert); はundefinedってことは使えない？
  31. this.#map.forEach(this)？
  32. (自作の `forEach` のコードを貼り付けて) これでいいってこと？
  33. [Symbol.iterator]()がわからない
  34. this.#map.entriesってこと？
  35. (自作の `[Symbol.iterator]()` のコードを貼り付けて) こういうこと？
  36. これってm.a = "a"とかって書いても影響を受けないようにするためにプライベートフィールド使っているよね？
  37. m.map.set(123, "abc")がエラーになることってどう確かめるの？Errorが呼ばれればいいの？
  38. m.keyType = "number"がエラーになることを確かめたい
  39. [Symbol.iterator]() って結局コメントに書くにはイテレーターを返すからentriesで呼び出すみたいなことを書くの？説明の仕方が難しい
  40. これに関しては難しすぎたので、AIに聞いたと書きたいが、他のもAIを聞きながらやっている。難易度が違いすぎてみたいなことを書きたい
  41. いや、記録じゃなくて、index.jsに書いときたい場合
  42. ai-usage.mdに記録して
- **AI の回答概要**:
  - 例 9-6 の `TypedMap` と `Map` の違いは、コンストラクタの引数 (`keyType, valueType, entries`)、`set` での型チェック、`keyType` / `valueType` プロパティの 3 つ。それ以外は `Map` の動作をそのまま使っている。なお、AI は例 9-6 のコードを手元のファイルではなく学習データの記憶から答えていたので、細部は教科書で確認するよう言われた。
  - コンストラクタのチェックは「作るときに渡す entries」、`set` のチェックは「作ったあとに追加するデータ」が対象で、チェックするタイミングが違う。継承版では `super(entries)` の中で `Map` のコンストラクタが `this.set()` を呼ぶが、`super()` より前に `this` を使えないため `this.keyType` がまだ `undefined` で、`this.keyType &&` によりチェックが素通りする。そのためコンストラクタで先にチェックしている。
  - 合成版では 3 つの引数は `TypedMap` が受け取り、中の `Map` には entries だけを入れる。`super()` がないので、コンストラクタの最初に型を設定できる。entries は、空の Map を作って自分の `set` で 1 件ずつ追加すれば、型チェックを `set` にまとめられる。
  - 中の Map を外から直接いじられないようにするには、9.3 のクロージャではなく `#` のプライベートフィールドが簡単。`#` で抜け道をふさいだ結果、外からデータを入れる方法は型チェック付きの `set` だけになる。ただしクラスの中からは `this.#map.set` で型チェックを飛ばせる。
  - `keyType` を隠す場合、あとから変えられると中のデータと合わなくなるのでセッターは作らない。外から読みたいときだけゲッターを作る。`set(key, value)` メソッドとセッター (`set keyType(v)`) は別物。
  - 「値が読み取られることはありません」という表示は、`#keyType` などに代入しているだけでまだ読んでいないという警告で、エラーではない。`set` などで使えば消える。
  - クラスのメソッドは定義を読み込んだ時点で用意されるので、`set` をコンストラクタより下に書いてもコンストラクタから呼べる。順番が大事なのはコンストラクタの中の処理。
  - `Map#set` はセットした値ではなく Map 自身を返す (つなげて書けるようにするため)。継承版の `super.set()` も `TypedMap` 自身を返していた。合成版で `this.#map` を返すと隠した Map が外に出て、`m.set("a", 1).set(123, "abc")` の 2 回目が型チェックをすり抜ける。なので `this.#map.set(key, value)` でデータを入れたあと、`return this` で `TypedMap` 自身を返す。例 9-6 の `return super.set(key, value)` を 2 行に分けた形。
  - どの `set` が呼ばれるかはドットの左側で決まる。`this.#map.set` は普通の Map の `set`、`this.set` は `TypedMap` の `set`。`set` の中で `this.set` を呼ぶと無限ループ (`RangeError`) になるが、コンストラクタの中で `this.set` を呼ぶのは問題ない。
  - entries は `[["a", 1], ["b", 2]]` のように `[キー, 値]` のペアを並べて渡す。別の Map や `Object.entries(obj)` も渡せる。`[["a"]]` は値が `undefined` になり型チェックで `TypeError` になる。`["", ""]` もキーが `undefined` になって `TypeError` になるが、`["ab", "cd"]` は文字列が分割代入されて通ってしまう (普通の `Map` ではエラー)。課題としては対応しなくてよい。
  - テストで `expect(map).toEqual(["a", 1])` が失敗するのは、`TypedMap` と配列を比べているため。`#` のフィールドは `toEqual` から見えないので、`TypedMap` 同士を比べても中身に関係なく一致してしまう。外に公開したメソッド (`get` など) を通して確かめる。
  - 合成版では `Map` のメソッドを受け継げないので、`get`、`has`、`delete`、`clear`、`keys`、`values`、`entries`、`forEach`、`[Symbol.iterator]`、`size` を自分で用意する。大半は `this.#map` の同じメソッドに引数を渡して結果を返すだけ。`size` はゲッター (`get size()`) で、中では `this.#map.size` とカッコなしで読む。
  - `getOrInsert` / `getOrInsertComputed` は値を書き込むので、足すなら型チェックが必要。継承版では、`Map` にこれらが追加されると内部で `this.set()` を呼ばないため型チェックの抜け道になる (親クラスの変化が子クラスを壊す、継承の弱点)。この環境 (Node.js v24.22.1) では `typeof new Map().getOrInsert` が `undefined` で使えないことを AI が実行して確認した。
  - `forEach` に `this` を渡すと関数ではないので `TypeError` になる。中の Map の `forEach` に `callbackFn` をそのまま渡すと 3 つ目の引数に中の Map が渡って漏れるので、自分で作ったアロー関数を渡し、その中で `callbackFn(value, key, this)` を呼ぶ。アロー関数の中の `this` は `TypedMap` 自身。テストは `toBe` で 3 つ目の引数が `m` 自身か確かめるとよい。`thisArg` への対応は任意。
  - `for...of` は内部で `[Symbol.iterator]()` を呼んでイテレータを受け取る。シンボルなのでメソッド名を `[ ]` で囲む。Map の `[Symbol.iterator]` と `entries` は同じものなので、`return this.#map.entries();` で中の Map のイテレータを返せばよい (カッコと `return` が必要)。`[...m]` を `toEqual` で比べて確かめられる。
  - `m.a = "a"` は普通のプロパティを追加するだけで、`#` の有無に関係なく書けるし、Map のデータにも影響しない。プライベートフィールドが防いでいるのは、中の Map や型の設定を外から直接いじること。
  - AI は最初「`m.map.set(...)` は構文エラー」と説明したが、訂正された。構文エラーになるのは `m.#map` で、テストファイルに書くとファイル全体が読み込めなくなる。`m.map.set(...)` は `m.map` が `undefined` なので実行時に `TypeError` になり、`toThrow(TypeError)` や `expect(m.map).toBeUndefined()` で確かめられる。
  - `m.keyType = "number"` はエラーにならず、`keyType` という普通のプロパティが増えるだけで `#keyType` は変わらない。確かめるべきは「代入後も文字列キーの `set` は成功し、数値キーの `set` は `TypeError` になる」こと。
  - `[Symbol.iterator]()` のコメントは「何のためにあるか」と「なぜ `entries()` か」を書くとよいと言われ、文例をもらった。AI 利用のメモを `index.js` に残す場合の文例ももらった。
- **備考**: AI は考え方のヒント、課題とは別の小さな例 (`Point`、`NumberList`、`Example` など)、Node での動作確認、自作のコードとテストのレビューを行った。解答コード (`index.js`) とテスト (`index.test.js`) は自分で作成した。全体的に AI に質問しながら進めたが、部分によって頼った度合いが違う。`set` の `return this` は AI の説明を聞いて理解しながら書いた。`forEach` は AI が示した `NumberList` の例をもとに書いた。`[Symbol.iterator]()` はイテレータの仕組みが難しく、ほかの部分と比べて難易度の差が大きかったため、ほぼ AI の説明どおりに書いた (`index.js` のコメントにも記載)。コメントの書き方も AI に相談した。
- **記録時点で AI から指摘されていた未対応の点** (いずれも次の記録のとおり修正済み):
  - `entries()` が `this.#valueType.entries()` になっている (`this.#map` の誤り)。`#valueType` は文字列なので、呼ぶと `TypeError` になる。
  - `size` のゲッターがまだない。
  - テストの `map.set(["a"])` / `map.set(["a","b"])` は配列 1 つをキーとして渡しているので、意図した「値がない」「値の型が違う」ではなく、キーの型チェックでエラーになっている。
  - テストの `expect(map).toEqual(["a",1])` は `get` などを使った確認に書き換える必要がある。

## 2026-12-03: `size` をゲッターにする理由について質問と、指摘点の修正

- **利用 AI**: Claude Code (Claude Opus 5.5)
- **プロンプト** (順に入力したもの):
  1. get size()にしないと、map.sizeで呼べないってこと？
  2. 追記して、他のも直した
- **AI の回答概要**:
  - 何も書かないと `m.size` は `undefined`、普通のメソッド `size()` にすると `m.size()` とカッコが必要になる。普通の `Map` と同じく `m.size` とカッコなしで読むにはゲッター (`get size()`) が必要。問題 9.2 の `c.x` と同じ仕組み。
  - `this.size = 0` のようにプロパティで持つと、`set` / `delete` / `clear` のたびに数え直す必要があってずれやすく、外から `m.size = 100` と書き換えられてしまう。ゲッターなら読まれるたびに `this.#map.size` から今の件数を取るのでずれず、セッターを作らなければ書き換えもできない。
- **備考**: 前回の記録で指摘されていた 4 点を自分で修正した。
  - `entries()` を `this.#map.entries()` に修正した。
  - `get size()` を追加した。
  - テストの `map.set(["a"])` / `map.set(["a","b"])` を `map.set("a")` / `map.set("a","b")` に直した。
  - テストの `expect(map).toEqual(["a",1])` を `expect(map.get("a")).toBe(1)` に書き換えた。
  - あわせて、`keyType` / `valueType` を外から代入しても型チェックが変わらないことと、`map.map.set(...)` が `TypeError` になることを確かめるテスト、entries に正しい型のペアを複数渡すテストを追加した。AI が `npx vitest run ch09/ex06` を実行し、テスト 9 件がすべて通ることを確認した。

## 2026-12-05: `forEach` と `[Symbol.iterator]` のテストの書き方について質問

- **利用 AI**: Claude Code (Claude Opus 5.5)
- **プロンプト** (順に入力したもの):
  1. forEach の 3 つ目の引数の確認ってどういう風に書けばいいの？
  2. [Symbol.iterator]: [...map]これってどういう使い方になるの？
  3. 全部確かめられたので、追加の質問と回答だけ追記して
- **AI の回答概要**:
  - `forEach` の 3 つ目の引数は、コールバックの外に `let` で変数を用意し、コールバックの中で 3 つ目の引数を代入しておき、`forEach` のあとで `toBe(map)` で比べる。課題とは別に、普通の配列の `forEach` で同じことを確かめる例を示された。
  - 注意点: 空の Map だとコールバックが呼ばれないのでデータを 1 件以上入れておく。`#map` は `toEqual` から見えないので `toBe` を使う。あとから代入するので `const` ではなく `let` にする。値とキーも同じ方法で確かめられる。
  - `[...map]` はスプレッド構文で、内部で `[Symbol.iterator]()` を呼んでイテレータから 1 件ずつ取り出し、新しい配列に並べる。`TypedMap` では `[キー, 値]` のペアが入れた順番に並ぶ。普通の配列になるので `expect([...map]).toEqual([["a", 1], ["b", 2]])` で中身を比べられる。
  - `[Symbol.iterator]()` があると、`for...of`、`Array.from(map)`、`new Map(map)` (中の `#map` ではなくコピーを作る)、分割代入 `const [first] = map` でも `TypedMap` が使えるようになる。
- **備考**: テストは AI の説明をもとに自分で書き、すべて確かめた。
