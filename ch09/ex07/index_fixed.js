export class LinkedList {
    #head = null;
    #tail = null;

    constructor() {
        this.#head = null;
        this.#tail = null;
    }

    push(value) {
        const newNode = { value, next: null };
        if (!this.#head) {
        this.#head = newNode;
        this.#tail = newNode;
        } else {
        this.#tail.next = newNode;
        this.#tail = newNode;
        }
    }

    pushAll(...items) {
        items.forEach((item) => this.push(item));
    }

    toString() {
        let current = this.#head;
        const values = [];
        while (current) {
        values.push(current.value);
        current = current.next;
        }
        return "[" + values.join(", ") + "]";
    }
}

/**
 * 要素のpush回数を記録するLinkedList
 */
export class InstrumentedLinkedList{
    #pushCount = 0;
    #linkedList; //プライベートフィールド

    constructor(){
        this.#linkedList = new LinkedList(); //LinkedListのインスタンスを生成
    }

    /**
     * 要素のpush操作が行われた回数
     */
    get pushCount() {
        return this.#pushCount;
    }

    push(item) {
        this.#linkedList.push(item); //生成したインスタンスのpushを呼ぶ。
        this.#pushCount++; //親のメソッドが勝手に呼ばれない。
    }

    pushAll(...items) {
        this.#linkedList.pushAll(...items); //生成したインスタンスのpushAllを呼ぶ。
        this.#pushCount += items.length; //親のメソッドが勝手に呼ばれない。
    }

    toString(){ //合成なので、InstrumentedLinkedListにもtoString()を書く。
        return this.#linkedList.toString();
    }
}