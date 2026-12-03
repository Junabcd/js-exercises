export class TypedMap{
    #keyType; //keyTypeを隠す。ゲッターがないので、外から読むことができないが直接書き換えられないようにする。
    #valueType; //valueTypeを隠す。ゲッターがないので、外から読むことができないが直接書き換えられないようにする。
    #map; //mapを隠す。外から書き換えられないようにする。
    constructor(keyType, valueType, entries){
        // keyTypeとvalueTypeと空のmapを先にセットすることで、entriesの型チェックもset(key, value)にまとめられる。=> 合成なので、thisキーワードを先に使用できる。
        this.#keyType = keyType;
        this.#valueType = valueType;
        this.#map = new Map();
        // entriesの型チェックを行う。
        if(entries){ //引数でentriesが渡されているかチェックする。
            for(let [k, v] of entries){ //entriesの中身を[key,value]に分割代入してset(key, value)で型チェックを行う。
                this.set(k,v); //自信で作成したsetを呼ぶ。
            }
        }
    }

    set(key, value){
        if(typeof key !== this.#keyType){ //すでにkeyTypeはセットされて存在するのでthis.#keyTypeは条件から外す。
            throw new TypeError(`${key} is not of type ${this.#keyType}`);
        }
        if(typeof value !== this.#valueType){ //すでにvalueTypeはセットされて存在するのでthis.#valueTypeは条件から外す。
            throw new TypeError(`${value} is not of type ${this.#valueType}`);
        }
        this.#map.set(key, value); //Mapのsetを呼ぶ。this.setにしてしまうと、自分で自分を呼び続けることになり、無限ループになる。 
        return this; //TypedMapを返す。
    }

    //Mapにあるメソッドを書いていく。getOrInsert()とgetOrInsertComputed()はこの環境にはなかったので省略。
    get(key){
        return this.#map.get(key);
    }

    has(key){
        return this.#map.has(key);
    }

    delete(key){
        return this.#map.delete(key);
    }

    clear(){
        return this.#map.clear();
    }

    entries(){
        return this.#map.entries();
    }

    keys(){
        return this.#map.keys();
    }

    values(){
        return this.#map.values();
    }

    // ※ほかの部分と比べて難易度が高く、ほぼAIの説明どおりに書いた。
    // コールバック関数で型チェックをすり抜けないように3つ目の引数をTypedMap自身にする。
    forEach(callbackFn){
        this.#map.forEach((value, key) => {callbackFn(value, key, this);});
    }

    // ※ほかの部分と比べて難易度が高く、ほぼAIの説明どおりに書いた。
    // for...of は内部で [Symbol.iterator]() を呼んでイテレータを受け取る。
    // Map の [Symbol.iterator] は entries と同じなので、中の Map の entries() のイテレータを返す。
    [Symbol.iterator](){
        return this.#map.entries();
    }

    // ※ほかの部分と比べて難易度が高く、ほぼAIの説明どおりに書いた。
    // 普通のMapはmap.sizeとカッコなしで件数を読むので、同じ使い方にするにはゲッターが必要。
    get size(){
        return this.#map.size;
    }
}