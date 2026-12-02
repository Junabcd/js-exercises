export class Warrior{
    #atk = 0; //プライベートフィールド
    constructor(x){
        this.atk = x; //セッターを呼び出して値をセットする。
    }
    get atk() { return this.#atk; }; //プライベートフィールドの値を読み取る。
    set atk(v) {
        if(v < 0) { //0未満のatkの場合はエラーにする。
            throw new Error("require : atk >= 0");
        }
        this.#atk = v; //0以上のatkならプライベートフィールドにセットする。
    }
    attack(){
        return this.#atk * 2; //プライベートフィールドを直接読んで、2倍する。
    }
}

export class MagicWarrior extends Warrior{ //extendsで拡張する。
    #mgc = 0; //プライベートフィールド
    constructor(x,y){ //WarriorのatkとMagicWarriorのmgcをそれぞれセットする。
        super(x); //Warriorのatkをセットする。
        this.mgc = y; //mgcをセットする。super(x)より前に呼び出すとエラーになる。
    }
    get mgc() { return this.#mgc; }; //mgcの値を返す。
    set mgc(v) {
        if(v < 0) { //0未満のmgcの場合はエラーにする。
            throw new Error("require : mgc >= 0");
        }
        this.#mgc = v; //0以上ならセット。
    }
    attack(){
        return this.#mgc + super.attack(); //Warriorのattackにmgcを上乗せする。
    }
}

export function WarriorProto(atk){
    Object.defineProperty(this, "atk", { //ゲッターとセッターをatkにつける。アクセサプロパティ。
        get() { return atk; }, //atkを返す。
        set(v) {
            if (v < 0){ //0未満のatkの場合はエラーにする。
                throw new Error("require : atk >= 0");
            }
            atk = v; //0以上ならセット。
        },
    });
    this.atk = atk; //セッターを通してatkをセットする。
}

WarriorProto.prototype.attack = function(){ //attackメソッド
    return this.atk * 2;
}

export function MagicWarriorProto(atk, mgc){
    WarriorProto.call(this, atk); //Warriorのatkを呼び出す。
    Object.defineProperty(this, "mgc", { //ゲッターとセッターをmgcにつける。アクセサプロパティ。
        get() { return mgc; }, //mgcを返す。
        set(v) {
            if (v < 0){ //0未満のmgcの場合はエラーにする。
                throw new Error("require : mgc >= 0");
            }
            mgc = v; //0以上ならセット。
        },
    });
    this.mgc = mgc; //セッターを通してmgcをセットする。
}

MagicWarriorProto.prototype = Object.create(WarriorProto.prototype); //プロトタイプ継承
MagicWarriorProto.prototype.constructor = MagicWarriorProto; //コンストラクターの付け直し
MagicWarriorProto.prototype.attack = function(){ //attackメソッド
    return WarriorProto.prototype.attack.call(this) + this.mgc; //Warriorのattackを呼び出して、mgcを加算する。
}