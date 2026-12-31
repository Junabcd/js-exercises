export class TypeMap{
    #map; //プライベートフィールド
    //コンストラクタにマップの入れ物を用意させる。
    constructor(){
        this.#map = new Map();
    }

    set(key, value){
        //keyがコンストラクタ関数かどうかチェックする。
        if(typeof key !== "function"){
            throw new TypeError(`${String(key)} is not of type function`); //シンボル値を入れた際に変換できずにエラーになってしまう問題を回避。（AI指摘）
        }
        //valueがkeyクラスのインスタンスかどうかチェックする。
        if(!(Object(value) instanceof key)){ //プリミティブな値にも対応できるようにラッパーする。
            throw new TypeError(`${String(value)} is not an instance of ${key.name}`); //シンボルを入れた際に変換できずにエラーになってしまう問題を回避。（AI指摘）
        }
        this.#map.set(key,value);
    }

    get(key){
        return this.#map.get(key); //keyに対応しているvalueを取り出してreturnする。
    }
}