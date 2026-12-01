import { PositiveNumber } from "./index.js";

test("xのプロパティを直接書き換える", () => {
    const p = new PositiveNumber(5);
    p.x = -1;
    expect(p.getX()).toBe(5);
});

test("コンストラクターに0を渡す", () => {
    expect(() => new PositiveNumber(0)).toThrow(Error);
});

test("セッターに0を渡す", () => {
    const p = new PositiveNumber(5);
    expect(() => p.setX(0)).toThrow(Error);
    expect(p.getX()).toBe(5);
});

test("セッターに2を渡す", () => {
    const p = new PositiveNumber(5);
    p.setX(2);
    expect(p.getX()).toBe(2);
});

test("インスタンスを2つ作る", () => {
    const p = new PositiveNumber(5);
    const q = new PositiveNumber(3);
    expect(p.getX()).toBe(5);
    expect(q.getX()).toBe(3);
});
