export function littleToBigEndian(uint32){
    const result = new Uint32Array(uint32.length); //結果を格納するための箱
    const argView = new DataView(uint32.buffer, uint32.byteOffset, uint32.byteLength); //引数のバイト列の中身を操作するためのインスタンス
    const resultView = new DataView(result.buffer); //結果のバイト列の中身を操作するためのインスタンス
    let value;
    for(let i = 0; i < uint32.length; i++){
        value = argView.getUint32(i * 4, true); //4バイトごとに取得したいのでi*4、リトルなのでtrue
        resultView.setUint32(i * 4, value, false); //4バイトごとにセットしたいのでi*4、ビッグなのでfalse
    }
    return result;
}

export function bigToLittleEndian(uint32){
    const result = new Uint32Array(uint32.length);
    const argView = new DataView(uint32.buffer, uint32.byteOffset, uint32.byteLength);
    const resultView = new DataView(result.buffer);
    let value;
    for(let i = 0; i < uint32.length; i++){
        value = argView.getUint32(i * 4, false); //4バイトごとに取得したいのでi*4、ビッグなのでfalse
        resultView.setUint32(i * 4, value, true); //4バイトごとに取得したいのでi*4、リトルなのでture
    }
    return result;
}