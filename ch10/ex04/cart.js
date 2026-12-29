const priceByItems = { //共通して使用する商品一覧
    apple: 200,
    orange: 150,
    banana: 300,
}

//defaultでexport
export default class Cart{ //カート内の商品の税抜き合計金額の計算
    price = 0;

    calc(items) {
        for(let item of items){
            if(priceByItems[item] === undefined){
                this.price += 0;
                continue;
            }
            this.price += priceByItems[item];
        }
        return this.price;
    }
}