import { InstrumentedLinkedList } from "./index_fixed.js"; //修正したファイルでテストが通るか確認。

describe("InstrumentedLinkedList", () => {
  it("#push", () => {
    const list = new InstrumentedLinkedList();
    list.push("A");
    expect(list.pushCount).toBe(1);
  });
  it("#pushAll", () => {
    const list = new InstrumentedLinkedList();
    list.pushAll("A", "B");
    expect(list.pushCount).toBe(2);
    expect(list.toString()).toBe("[A, B]"); //toStringが合成で正しく書けているかのテストを追加。
  });
});
