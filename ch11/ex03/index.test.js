import { littleToBigEndian, bigToLittleEndian } from "./index.js";

test("空の配列を渡す", () => {
    const unit32 = new Uint32Array([]);
    expect(littleToBigEndian(unit32)).toEqual(new Uint32Array([]));
    expect(bigToLittleEndian(unit32)).toEqual(new Uint32Array([]));
});

//バイト列で確認したいのでUint8Arrayで作成する。
test("4バイトの配列を渡す", () => {
    const unit32 = new Uint32Array(new Uint8Array([0x12, 0x34, 0x56, 0x78]).buffer);
    const result = new Uint32Array(new Uint8Array([0x78, 0x56, 0x34, 0x12]).buffer)
    expect(littleToBigEndian(unit32)).toEqual(result);
    expect(bigToLittleEndian(unit32)).toEqual(result);
});

test("8バイトの配列を渡す", () => {
    const unit32 = new Uint32Array(new Uint8Array([0x12, 0x34, 0x56, 0x78, 0x13, 0x57, 0x91, 0x35]).buffer);
    const result = new Uint32Array(new Uint8Array([0x78, 0x56, 0x34, 0x12, 0x35, 0x91, 0x57, 0x13]).buffer)
    expect(littleToBigEndian(unit32)).toEqual(result);
    expect(bigToLittleEndian(unit32)).toEqual(result);
});

test("0x00を含む配列を渡す", () => {
    const unit32 = new Uint32Array(new Uint8Array([0x12, 0x34, 0x56, 0x78, 0x13, 0x57, 0x00, 0x00]).buffer);
    const result = new Uint32Array(new Uint8Array([0x78, 0x56, 0x34, 0x12, 0x00, 0x00, 0x57, 0x13]).buffer)
    expect(littleToBigEndian(unit32)).toEqual(result);
    expect(bigToLittleEndian(unit32)).toEqual(result);
});

// AI指摘
test("32ビットの最小値を渡す", () => {
    const unit32 = new Uint32Array(new Uint8Array([0x00, 0x00, 0x00, 0x00]).buffer);
    const result = new Uint32Array(new Uint8Array([0x00, 0x00, 0x00, 0x00]).buffer)
    expect(littleToBigEndian(unit32)).toEqual(result);
    expect(bigToLittleEndian(unit32)).toEqual(result);
});

test("32ビットの最大値を渡す", () => {
    const unit32 = new Uint32Array(new Uint8Array([0xFF, 0xFF, 0xFF, 0xFF]).buffer);
    const result = new Uint32Array(new Uint8Array([0xFF, 0xFF, 0xFF, 0xFF]).buffer)
    expect(littleToBigEndian(unit32)).toEqual(result);
    expect(bigToLittleEndian(unit32)).toEqual(result);
});

test("32ビットの符号ありなしの境界値を渡す", () => {
    const unit32 = new Uint32Array(new Uint8Array([0x80, 0x00, 0x00, 0x00]).buffer);
    const result = new Uint32Array(new Uint8Array([0x00, 0x00, 0x00, 0x80]).buffer)
    expect(littleToBigEndian(unit32)).toEqual(result);
    expect(bigToLittleEndian(unit32)).toEqual(result);
});