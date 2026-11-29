import { any, catching } from "./index.js";

describe("any", () => {
    it("関数を渡さない", () => {
        expect(any()()).toBe(false);
    });

    it("関数以外を渡す", () => {
        expect(() => any(42)()).toThrow(TypeError);
    });

    it("関数を1つ渡す（true）", () => {
        expect(any((n) => n > 0)(1,3,5,7,9)).toBe(true);
    });

    it("関数を1つ渡す（false）", () => {
        expect(any((n) => n > 0)(0)).toBe(false);
    });

    it("関数を2つ渡す（true）", () => { //引数が配列のまま渡されていないかを確かめるテスト
        expect(any((n) => n > 0,(n) => n < 0)(-2,-1,1,2)).toBe(true);
    });

    it("関数を2つ渡す（false）", () => {
        expect(any((n) => n > 0,(n) => n < 0)(0)).toBe(false);
    });

    it("残余パラメーターの引数を正しく渡せているか", () => { //すべての引数が届いているかのテスト、 2つの引数を使うので、bが届いていなければ結果が変わる。
        expect(any((a, b) => a + b === 10)(3,7)).toBe(true);
    });
});

describe("catching", () => {
    it("関数を渡さない", () => {
        expect(() => catching()()).toThrow(TypeError);
    });

    it("関数以外を渡す（1つ目）", () => {
        expect(() => catching(42,(e) => {return { error: e.toString() };})()).toThrow(TypeError);
    });

    it("関数以外を渡す（2つ目）", () => {
        expect(() => catching(JSON.parse,42)()).toThrow(TypeError);
    });

    it("関数を2つ渡す（エラーなし）", () => {
        const safeJsonParse = catching(JSON.parse, (e) => {
            return { error: e.toString() };
        });
        expect(safeJsonParse('{"a": 1}')).toEqual({"a": 1});
    });

    it("関数を2つ渡す（エラーあり）", () => {
        const safeJsonParse = catching(JSON.parse, (e) => {
            return { error: e.toString() };
        });
        expect(safeJsonParse("{Invalid Json}")).toEqual({ error: expect.stringContaining("SyntaxError")}); //オブジェクトの形を確かめつつ、文字列の中身を部分一致で比較。
    });

    it("残余パラメーターの引数を正しく渡せているか", () => { //すべての引数が届いているかのテスト、 2つの引数を使うので、bが届いていなければ結果が変わる。
        expect(catching((a, b) => a + b, () => null)(1, 2)).toBe(3);
    });
});