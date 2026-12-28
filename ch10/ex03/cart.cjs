const priceByItems = { //共通して使用する商品一覧
    apple: 200,
    orange: 150,
    banana: 300,
}

class Cart{ //カート内の商品の税抜き合計金額の計算
    price = 0;

    sum(items) {
        for(let item of items){
            if(priceByItems[item] === undefined){
                this.price += 0;
                continue;
            }
            this.price += priceByItems[item];
        }
        return calcTax(this.price);
    }
}

function calcTax(sum){ //税計算
    return Math.floor(sum * 1.1);
} 

module.exports = { Cart, calcTax };