# 問題10.5
## 問題10.3のエクスポート元の関数・クラスの名前変更
```cart.cjs```のクラス```Cart```と関数```calcTax```を以下のように変更する。
```
Cart => CartRenamed
calcTax => calcTaxRenamed
```
変更した結果、```cart.cjs```のエクスポートが以下のように変わった。
```JS
module.exports = { Cart: CartRenamed, calcTax: calcTaxRenamed };
```
```index.cjs```に関してはコード変更は起こらなかった。この状態で```index.cjs```を```node```で問題なく実行できることを確認した。  
また、```cart.cjs```のエクスポートを以下のように変更した。
```JS
module.exports = { CartRenamed: CartRenamed, calcTaxRenamed: calcTaxRenamed };
```
その結果、インポート側である```index.cjs```のコードが以下のように変更された。
```JS
const { CartRenamed: Cart, calcTaxRenamed: calcTax } = require("./cart.cjs");
```
この状態で```index.cjs```を```node```で問題なく実行できることを確認した。  
内部でクラスや関数の名前を変更すると```:```を用いて、外から見える名前と内部で変更した名前が対応するように変わることを確認した。

## 問題10.4のエクスポート元の関数・クラスの名前変更
```cart.js```のクラス```Cart```を以下のように変更する。
```
Cart => CartRenamed
```
変更した結果、```shop.js```のインポートと再エクスポートが以下のように変わった。
```JS
import CartRenamed from "./cart.js";
export { taxCalc, discountCalc, CartRenamed as Cart };
```  
この状態で```index.js```を```node```で問題なく実行できることを確認した。  
```shop.js```で```CartRenamed```としてインポートし、再エクスポートする際に```Cart```としてエクスポートすることで、```index.js```のインポートに影響が出ないようになっていることが確認できた。  
```dicount.js```の関数```calc```と```price.js```の関数```calc```を以下のように変更する。
```
calc => calcRenamed
```
変更した結果、```shop.js```のインポートが以下のように変わった。
```JS
import { calcRenamed as taxCalc } from "./price.js";
import { calcRenamed as discountCalc } from "./discount.js";
```  
この状態で```index.js```を```node```で問題なく実行できることを確認した。  
この場合も```shop.js```でインポートする際の名前を```calcRenamed```に変更することで、```index.js```のインポートに影響が出ないようになっていることが確認できた。  
```shop.js```の再エクスポートを以下のように変更する。
```
taxCalc => taxCalcRenamed
discountCalc => discountCalcRenamed
Cart => CartRenamed
```
変更した結果、```shop.js```の再エクスポートが以下のように変わった。
```JS
export { taxCalc as taxCalcRenamed, discountCalc as discountCalcRenamed, Cart as CartRenamed };
```
```as```の左側がそれぞれ名前変更してインポートした関数やクラスで、右側が再エクスポートする際の名前として名前変更したものになっていることが確認できた。  
この状態で```index.js```を```node```で問題なく実行できることを確認した。  
また、```index.js```のインポートと実行コードが以下のように変わった。
```JS
import { taxCalcRenamed, discountCalcRenamed, CartRenamed } from "./shop.js";
const cart1 = new CartRenamed();
const price1 = taxCalcRenamed(cart1.calc(items1));
const cart2 = new CartRenamed();
const discountPrice = discountCalcRenamed(cart2.calc(items2), rate);
const price2 = taxCalcRenamed(discountPrice);
```
```index.js```では```shop.js```からすべてインポートしているので、```shop.js```側で変更された名前にインポート側も変更されていることが確認できた。また、インポートした際に名前が変更されているので、実行コードも併せて変更されていることが確認できた。  
この状態で```index.js```を```node```で問題なく実行できることを確認した。  

## 備考
```shop.js```をVS Code上でタブで開かずに```discount.js```と```price.js```の関数を名前変更した際、```shop.js```側が名前変更されずに、```index.js```を```node```で実行してエラーになることを確認した。  
AIに聞いたとこと、VS Codeではタブで開かれていないファイルは追従の対象外となってしまう仕様のようだった。  
この状態で```shop.js```をタブで開かずに、```cart.js```を以下のように変更した。
```
Cart => CartRenamed
```
```cart.js```以外、コード変更が起きていない状態で、```index.js```を```node```で問題なく実行できることを確認した。  
```cart.js```のクラス```Cart```は```default```でエクスポートされているので、内部でクラス名を変更しても、外側からは```default```としてインポートする。インポート側では内部で使用するためのクラス名として```Cart```と指定しているので、エクスポート側が変更されても影響しない。  
よって、上記の場合でも問題なく実行できたと考えられる。
