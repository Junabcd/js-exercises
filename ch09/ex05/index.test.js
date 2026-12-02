import { instanceOf } from "./index.js";

test("クラスから直接生成したインスタンス", () => {
    class A {};
    const a = new A();
    expect(instanceOf(a, A)).toBe(true);
});

test("1段継承したクラスでの確認", () => {
    class A {};
    class B  extends A {};
    const b = new B();
    expect(instanceOf(b, A)).toBe(true);
});

test("1段継承したクラスでの確認（逆向き）", () => {
    class A {};
    class B  extends A {};
    const a = new A();
    expect(instanceOf(a, B)).toBe(false);
});

test("多段継承したクラスでの確認", () => {
    class A {};
    class B  extends A {};
    class C  extends B {};
    class D  extends C {};
    class E  extends D {};
    const e = new E();
    expect(instanceOf(e, A)).toBe(true);
});

test("継承していないクラスでの確認", () => {
    class A {};
    class B  extends A {};
    class C  extends B {};
    class D  extends C {};
    class E  extends D {};
    class F {};
    const e = new E();
    expect(instanceOf(e, F)).toBe(false);
});

test("複数の継承クラスでの確認", () => {
    class A {};
    class B  extends A {};
    class C  extends A {};
    class D  extends A {};
    const b = new B();
    const c = new C();
    const d = new D();
    expect(instanceOf(b, A)).toBe(true);
    expect(instanceOf(c, A)).toBe(true);
    expect(instanceOf(d, A)).toBe(true);
    expect(instanceOf(b, C)).toBe(false);
    expect(instanceOf(b, D)).toBe(false);
    expect(instanceOf(c, B)).toBe(false);
    expect(instanceOf(c, D)).toBe(false);
    expect(instanceOf(d, B)).toBe(false);
    expect(instanceOf(d, C)).toBe(false); 
});

test("インスタンスに文字列を入れる", () => {
    expect(instanceOf("foo", String)).toBe(false);
});

test("インスタンスにnullを入れる", () => {
    expect(instanceOf(null, Object)).toBe(false);
});

test("インスタンスに関数を入れる", () => {
    function f(){};
    expect(instanceOf(f, Function)).toBe(true);
});

test("オブジェクトプロトチェーンに到達するか", () => {
    class A {};
    class B  extends A {};
    const b = new B();
    expect(instanceOf(b, Object)).toBe(true);
});

test("プロトタイプを持たないオブジェクト", () => {
    expect(instanceOf(Object.create(null), Object)).toBe(false);
});