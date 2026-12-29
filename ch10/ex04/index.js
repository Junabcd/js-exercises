//shop.jsにまとめてあるので、そこからimportする。
import { taxCalc, discountCalc, Cart } from "./shop.js";

//税計算のみを行う商品カート
const cart1 = new Cart();
const items1 = ["orange","banana"];
const price1 = taxCalc(cart1.calc(items1));
console.log(price1); //495円になっていることを確認。

//税計算と割引計算を行う商品カート
const cart2 = new Cart();
const items2 = ["apple","banana","strawberry"];
const rate = 20;
const discountPrice = discountCalc(cart2.calc(items2), rate);
const price2 = taxCalc(discountPrice);
console.log(price2); //20%割引された料金、440円になっていることを確認。