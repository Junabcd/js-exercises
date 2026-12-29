//名前変更をしてimport
import { calc as taxCalc } from "./price.js";
import { calc as discountCalc } from "./discount.js";
import Cart from "./cart.js";

//再エクスポート
export { taxCalc, discountCalc, Cart };