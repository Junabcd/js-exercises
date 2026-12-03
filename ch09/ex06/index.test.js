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