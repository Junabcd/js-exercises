import { expect } from "vitest";
import { cache, slowFn } from "./index.js";

describe("slowFn", () => {
    it("引数に文字列を渡す", () => {
        expect(() => slowFn("string")).toThrow(TypeError);
    });

    it("引数にnullを渡す", () => {
        expect(() => slowFn(null)).toThrow(TypeError);
    });

    it("引数にkeyがnではないobjを渡す", () => {
        expect(() => slowFn({a : 1})).toThrow(TypeError);
    });

    it("引数にvalueが負のobjを渡す", () => {
        expect(() => slowFn({n : -1})).toThrow(TypeError);
    });

    it("引数にvalueが整数ではないobjを渡す", () => {
        expect(() => slowFn({n : 1.5})).toThrow(TypeError);
    });

    it("引数にvalueが10のobjを渡す", () => {
        expect(slowFn({n : 10})).toBe(55);
    });
});

describe("cache", () => {
    it("slowFnの引数に別objを渡す", () => {
        const spy = vi.fn(slowFn);
        const cachedSlowFn = cache(spy);
        cachedSlowFn({n : 3});
        cachedSlowFn({n : 5});
        expect(spy).toHaveBeenCalledTimes(2);
    });

    it("slowFnの引数に中身が同じな別objを渡す", () => {
        const spy = vi.fn(slowFn);
        const cachedSlowFn = cache(spy);
        const a = {n : 3};
        const b = {n : 3};
        cachedSlowFn(a);
        cachedSlowFn(b);
        expect(spy).toHaveBeenCalledTimes(2);
    });

    it("slowFnの引数に同じobjを渡す", () => {
        const spy = vi.fn(slowFn);
        const cachedSlowFn = cache(spy);
        const a = {n : 10};
        expect(cachedSlowFn(a)).toBe(55);
        expect(cachedSlowFn(a)).toBe(55); //キャッシュの値がreturnされているか確認
        expect(spy).toHaveBeenCalledTimes(1);
    });

    //AI指摘
    //登録済みかどうかをhasではなくgetの結果で判定すると失敗する
    it("undefinedを返す関数でもキャッシュが作られる", () => {
        const spy = vi.fn(() => {});
        const cachedSlowFn = cache(spy);
        const a = {};
        expect(cachedSlowFn(a)).toBe(undefined);
        expect(cachedSlowFn(a)).toBe(undefined); //キャッシュの値がreturnされているか確認
        expect(spy).toHaveBeenCalledTimes(1);
    });
});