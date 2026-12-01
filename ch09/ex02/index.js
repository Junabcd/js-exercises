export class C{
    n = 0; //nを定義
    get x(){ //ゲッターとして定義する。
        return this.n++; //nを返してインクリメントする。
    }
}