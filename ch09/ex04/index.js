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
    constructor(x,y){ //Warriorのatkとmgcをそれぞれセットする。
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