import { TypeMap } from "./index.js";

test("キーに文字列を渡す", () => {
    const map = new TypeMap();
    expect(() => map.set("string","abc")).toThrow(TypeError);
});

test("キーにnullを渡す", () => {
    const map = new TypeMap();
    expect(() => map.set(null,"abc")).toThrow(TypeError);
});

test("キーにインスタンスを渡す", () => {
    class Foo{}
    const map = new TypeMap();
    expect(() => map.set(new Foo(),"abc")).toThrow(TypeError);
});

test("キーにアロー関数を渡す", () => {
    const arrow = () => {};
    const map = new TypeMap();
    expect(() => map.set(arrow,{})).toThrow(TypeError);
});

test("キーにシンボルを渡す", () => { //変換エラーによるエラー文でないことを確認する。
    const map = new TypeMap();
    expect(() => map.set(Symbol("test"),"abc")).toThrow("is not of type function");
});

test("valueがkeyクラスのインスタンスでない", () => {
    class Foo{}
    const map = new TypeMap();
    expect(() => map.set(Foo,"string")).toThrow(TypeError);
});

test("valueがkeyクラスのインスタンスである", () => {
    class Foo{}
    const foo = new Foo();
    const map = new TypeMap();
    map.set(Foo,foo);
    expect(map.get(Foo)).toBe(foo);
});

test("valueがプリミティブ（文字列）", () => {
    const map = new TypeMap();
    map.set(String,"abc");
    expect(map.get(String)).toBe("abc");
});

test("valueがプリミティブ（Boolean）", () => {
    const map = new TypeMap();
    map.set(Boolean,false);
    expect(map.get(Boolean)).toBe(false);
});

test("valueがプリミティブ（数字）", () => {
    const map = new TypeMap();
    map.set(Number,1);
    expect(map.get(Number)).toBe(1);
});

test("valueが0", () => {
    const map = new TypeMap();
    map.set(Number,0);
    expect(map.get(Number)).toBe(0);
});

test("valueがNaN", () => {
    const map = new TypeMap();
    map.set(Number,NaN);
    expect(map.get(Number)).toBe(NaN);
});

test("valueがInfinity", () => {
    const map = new TypeMap();
    map.set(Number,Infinity);
    expect(map.get(Number)).toBe(Infinity);
});

test("同じkeyで異なるvalueを渡す", () => {
    const map = new TypeMap();
    map.set(String,"a");
    map.set(String,"b");
    expect(map.get(String)).toBe("b");
});

test("異なるkeyで異なるvalueを渡す", () => {
    const map = new TypeMap();
    map.set(String,"a");
    map.set(Number,1);
    expect(map.get(String)).toBe("a");
    expect(map.get(Number)).toBe(1);
});

test("setされていないものをgetする", () => {
    const map = new TypeMap();
    map.set(String,"a");
    map.set(Number,1);
    expect(map.get(Boolean)).toBe(undefined);
});