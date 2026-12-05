# AI 利用記録 (ch09/ex07)

## 2026-12-05: 継承版 `pushAll` でカウントが二重になる理由と、合成での書き換えについて質問

- **利用 AI**: Claude Code (Claude Opus 5.5)
- **プロンプト** (順に入力したもの):
  1. 問題9.7でpushAllが継承を行う場合、2つのアイテムを追加したらカウントが4になるみたい。index.jsを見た感じ、プッシュしたitemの長さをそのままカウントに渡しているので、長さが2であれば合うはずだが、継承して親元を呼び出しているのが関係して2回分まとめてpushされてたりするのかな？
  2. 合成で回避できるのはsuperで親を呼ばなくていいし、親と子のフィールドをそれぞれ分けてプログラミングできるから、pushAllの場合も子のインスタンスでpushも含めて実行できて区別できるからではと思ったけど違う？
  3. LinkedListはそのまま書いて、InstrumentedLinkedListで合成のものを書けばいいの？
  4. (自作の `toString()` のコードを貼り付けて) toStringはLinkedListのtoStringメソッドを呼んで返せばいいんだよね？
  5. ai-usage.mdに記録して
- **AI の回答概要**:
  - リストに入る要素は 2 つだけで、増えすぎているのはカウントだけ。親の `pushAll` の中の `this.push(item)` の `this` は `InstrumentedLinkedList` のインスタンスなので、子でオーバーライドした `push` が呼ばれて +2 になる。そのあと子の `pushAll` の `+= items.length` でさらに +2 され、合計 4 になる。
  - 子クラスが「親の `pushAll` は内部で `push` を使っている」という実装の詳細に依存してしまうのが問題 (継承はカプセル化を破る)。子の `push` に `console.log` を入れると、`super.pushAll` の中から呼ばれていることを確かめられる。
  - 合成で直る理由についての自分の考えは、方向性は合っているが決め手がずれていると言われた。合成でも内部のリストの `pushAll` は呼ぶので、「`super` で親を呼ばなくてよい」ことが理由ではない。また、`pushAll` の中の `push` は子 (ラッパー) ではなく内部の `LinkedList` のインスタンスで実行される (自分の理解とは逆)。
  - 本当の違いは、親のメソッドの中の `this` が誰を指すか。継承では `this` が子のインスタンスなので、親のコードが子のオーバーライドを呼び戻してしまう。合成では `this` は内部の `LinkedList` なので `LinkedList` の `push` が呼ばれ、ラッパーの `push` は呼び戻されない。
  - `LinkedList` は変えずに、`InstrumentedLinkedList` の `extends` をやめて、内部に `LinkedList` をプライベートフィールドで持つ形に書き直せばよい。`toString` は自分で用意しないと `[object Object]` になる。元の継承版は消さずに残すとよい (別名にする、別ファイルにする、コメントで残すなど)。
  - `toString` は `this.#linkedList.toString()` を返すだけでよい (すべて委譲するメソッド)。`#linkedList` はクラスの先頭で宣言しておく必要がある。`list.toString()` が `"[A, B]"` になるかを確かめるテストを足すとよい。
- **備考**: AI は考え方のヒントと処理の流れの説明を行った。合成版のコード (`index_fixed.js`) は自分で作成し、元の継承版 (`index.js`) はそのまま残した。テスト (`index.test.js`) の読み込み先を `index_fixed.js` に変え、`toString` のテストを追加した。記録時点で AI が `npx vitest run ch09/ex07` を実行し、テスト 2 件が通ることを確認した。
