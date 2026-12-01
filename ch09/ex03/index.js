export class PositiveNumber {
    constructor(x) {
        if(x <= 0) {
            throw new Error("require : x > 0");
        }
        this.getX = function(){return x;}; //コンストラクター内でゲッターを定義する。
        this.setX = function(n){ //コンストラクター内でセッターを定義する。クロージャーを使用することで、xプロパティにアクセスされても書き換えられないようにする。
            if(n <= 0) {
                throw new Error("require : x > 0");
            }
            x = n;
        };
    }
}