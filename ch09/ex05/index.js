export function instanceOf(object, constructor){
    if(typeof object !== "object" && typeof object !== "function"){ //getPrototypeOfはラッパーオブジェクトを作る。
        return false; //instanceofは左辺にobjectや関数じゃないものを入れるとfalseを返す。
    }
    if(object === null){ //typeof nullはobjectなのではじく。
        return false;
    }
    let proto = Object.getPrototypeOf(object);
    while(proto !== null){
        if(proto === constructor.prototype){
            return true;
        }
        proto = Object.getPrototypeOf(proto);
    }
    return false;
}