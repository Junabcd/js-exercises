//開放閉鎖の原則（open/closed principle）
//違反した書き方
class DiscountCalculator{ //割引の計算
    calcPrice(price,type){ //値段とタイプを引数にする。
        switch(type){ //タイプによって分ける => タイプが増えるとここに追記していく必要が出てくる
            case "student":
                return price * 0.8;
            case "senior":
                return price * 0.6;
            case "normal":
                return price;
            default:
                return price;            
        }
    }
}

//準拠した書き方
//それぞれのタイプごとの割引をクラスごとに記載
class StudentDiscount{
    calcPrice(price){
        return price * 0.8;
    }
}

class SeniorDiscount{
    calcPrice(price){
        return price * 0.6;
    }
}

class NormalDiscount{
    calcPrice(price){
        return price;
    }
}

class NoDiscount{
    calcPrice(price){
        return price;
    }
}

//割引タイプのインスタンスと値段を引数で受け取って計算する => タイプのクラスが増えてもこのクラスは変わらない
//説明のため違反版と同名にしている (実行は想定しない)
class DiscountCalculator{
    calc(discount, price){
        return discount.calcPrice(price);
    }
}