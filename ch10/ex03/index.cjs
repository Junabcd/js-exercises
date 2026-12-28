//必要なモジュールへの参照を取得する。
const { Cart, calcTax } = require("./cart.cjs");

//モジュールを使ってコードを記述する。
const itemsA = ["apple","banana","strawberry"];
const itemsB = ["orange"];
const p1 = new Cart();
const p2 = new Cart();
console.log(p1.sum(itemsA)); //strawberryを除いて計算して、550円になることを確認。
console.log(p2.sum(itemsB)); //別カートとして計算されて、165円になることを確認。

//関数を使用して計算をする。
const result = calcTax(1000);
console.log(result); //計算されて、1100円になっていることを確認。