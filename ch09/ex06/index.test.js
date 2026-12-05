import { TypedMap } from "./index.js";

test("setにキーだけ渡す", () => {
    const map = new TypedMap("string","number");
    expect(() => map.set("a")).toThrow(TypeError);
});

test("setに型が違うものを渡す", () => {
    const map = new TypedMap("string","number");
    expect(() => map.set("a","b")).toThrow(TypeError);
});

test("setに型があっているものを渡す", () => {
    const map = new TypedMap("string","number");
    map.set("a",1);
    expect(map.get("a")).toBe(1);
});

test("外からkeyTypeが見えない", () => {
    const map = new TypedMap("string","number");
    map.keyType = "number";
    map.set("a",1);
    expect(map.get("a")).toBe(1);
});

test("外からvalueTypeが見えない", () => {
    const map = new TypedMap("string","number");
    map.valueType = "boolean";
    map.set("a",1);
    expect(map.get("a")).toBe(1);
});

test("外からmapが見えない", () => {
    const map = new TypedMap("string","number");
    expect(() => map.map.set("a",true)).toThrow(TypeError);
});

test("entriesにキーだけ渡す", () => {
    expect(() => new TypedMap("string","number",[["a"]])).toThrow(TypeError);
});

test("entriesに型が違うものを渡す", () => {
    expect(() => new TypedMap("string","number",[["a","b"]])).toThrow(TypeError);
});

test("entriesに型があっているものを複数渡す", () => {
    const map = new TypedMap("string","number",[["a",1],["b",2]]);
    expect(map.get("a")).toBe(1);
    expect(map.get("b")).toBe(2);
});

// 以下AI指摘で追加
test("setのつなげ書き", () => {
    const map = new TypedMap("string","number");
    expect(() => map.set("a", 1).set(1, 1).toThrow(TypeError));
});

test("forEachの3つ目の引数", () => {
    const map = new TypedMap("string","number",[["a",1],["b",2]]);
    let received;
    map.forEach((value, key, a) => {
        received = a;
    });
    expect(received).toBe(map);
});

test("[Symbol.iterator]の確認", () => {
    const map = new TypedMap("string","number",[["a",1],["b",2]]);
    const arr = [...map]
    expect(arr).toEqual([["a", 1], ["b", 2]]);
});