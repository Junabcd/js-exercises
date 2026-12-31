# 問題10.4
## 予想
通常の配列で行う行列の乗算と型付きの配列で行う行列の乗算の計算速度を比較した場合、初めから型が決められている型付きの配列での行列の計算速度の方が速いと予想。  
設定値は以下の通り。
```JS
const [N, K, M] = [100, 200, 300];
const lhsB = new Float64Array(N * K).fill(0.0).map((_, i) => lhsA[i]);
const rhsB = new Float64Array(K * M).fill(0.0).map((_, i) => rhsA[i]);
const resultB = new Float64Array(N * M).fill(0.0);
```

## 結果
それぞれの計算結果は以下のようになった。
```
arrayMultiply: 2.4583000000000013
typedArrayMultiply: 0.8795000000000002
```
予想通り、型付きの配列の方が計算速度は速かった。  
設定値は以下の通り。
```JS
const [N, K, M] = [100, 200, 300];
const lhsB = new Float64Array(N * K).fill(0.0).map((_, i) => lhsA[i]);
const rhsB = new Float64Array(K * M).fill(0.0).map((_, i) => rhsA[i]);
const resultB = new Float64Array(N * M).fill(0.0);
```

## 行列の数を変更して実行
以下のように数を変えてそれぞれ実行した結果を記載する。
### パターン1
```JS
const [N, K, M] = [10, 20, 30];
```
```
arrayMultiply: 0.11759999999999948
typedArrayMultiply: 0.010699999999999932
```

### パターン2
```JS
const [N, K, M] = [1000, 2000, 3000];
```
```
arrayMultiply: 254.23680000000013
typedArrayMultiply: 256.44050000000016
```

### パターン3
パターン2と同じ条件で2回実行。
```
arrayMultiply: 250.78229999999985
typedArrayMultiply: 212.7405000000001
```
```
arrayMultiply: 247.23750000000018
typedArrayMultiply: 212.35109999999986
```

### パターン4
```JS
const [N, K, M] = [100, 2000, 300];
```
```
arrayMultiply: 6.069600000000008
typedArrayMultiply: 5.639799999999994
```

### パターン5
```JS
const [N, K, M] = [500, 600, 400];
```
```
arrayMultiply: 16.5938
typedArrayMultiply: 9.613700000000009
```

### パターン6
パターン5と同じ条件で再度実行。
```JS
const [N, K, M] = [500, 600, 400];
```
```
arrayMultiply: 15.504900000000006
typedArrayMultiply: 10.379599999999996
```

### 実行した結果
パターン2を除いて、どのパターンも型付き配列の方が計算速度が速かった。  
パターン2の場合は同じ条件で実行を繰り返し行ったところ、型付き配列の方が計算速度が速かった。  
また、最初に```Math.random()```を使用しているので、同じ条件で実行しても差異が出てきた。  
計算速度の差異は行列が大きいほど大きくなる傾向が見えた。

## 型付き配列の型を変更して実行
以下のように型を変えてそれぞれ実行した結果を記載する。
### パターン1
```JS
const lhsB = new Uint8Array(N * K).fill(0.0).map((_, i) => lhsA[i]);
const rhsB = new Uint8Array(K * M).fill(0.0).map((_, i) => rhsA[i]);
const resultB = new Uint8Array(N * M).fill(0.0);
```
```
arrayMultiply: 1.5750000000000028
typedArrayMultiply: 0.504099999999994
```

### パターン2
```JS
const lhsB = new Uint16Array(N * K).fill(0.0).map((_, i) => lhsA[i]);
const rhsB = new Uint16Array(K * M).fill(0.0).map((_, i) => rhsA[i]);
const resultB = new Uint16Array(N * M).fill(0.0);
```
```
arrayMultiply: 1.6362999999999985
typedArrayMultiply: 0.5700000000000003
```

### パターン3
```JS
const lhsB = new Uint32Array(N * K).fill(0.0).map((_, i) => lhsA[i]);
const rhsB = new Uint32Array(K * M).fill(0.0).map((_, i) => rhsA[i]);
const resultB = new Uint32Array(N * M).fill(0.0);
```
```
arrayMultiply: 1.518499999999996
typedArrayMultiply: 0.6465999999999994
```

### パターン4
```JS
const lhsB = new Int8Array(N * K).fill(0.0).map((_, i) => lhsA[i]);
const rhsB = new Int8Array(K * M).fill(0.0).map((_, i) => rhsA[i]);
const resultB = new Int8Array(N * M).fill(0.0);
```
```
arrayMultiply: 1.5101999999999975
typedArrayMultiply: 0.5989000000000004
```

### パターン5
```JS
const lhsB = new Int16Array(N * K).fill(0.0).map((_, i) => lhsA[i]);
const rhsB = new Int16Array(K * M).fill(0.0).map((_, i) => rhsA[i]);
const resultB = new Int16Array(N * M).fill(0.0);
```
```
arrayMultiply: 1.5833000000000013
typedArrayMultiply: 0.5650000000000048
```

### パターン6
```JS
const lhsB = new Float32Array(N * K).fill(0.0).map((_, i) => lhsA[i]);
const rhsB = new Float32Array(K * M).fill(0.0).map((_, i) => rhsA[i]);
const resultB = new Float32Array(N * M).fill(0.0);
```
```
arrayMultiply: 1.8727000000000018
typedArrayMultiply: 0.6555999999999997
```

### パターン7
```JS
const lhsB = new BigUint64Array(N * K).fill(0.0).map((_, i) => lhsA[i]);
const rhsB = new BigUint64Array(K * M).fill(0.0).map((_, i) => rhsA[i]);
const resultB = new BigUint64Array(N * M).fill(0.0);
```
```
TypeError: Cannot convert 0 to a BigInt
```

### 実行した結果
どのパターンも1秒前後の計算差異に収まったことが確認できた。  
```BigUint64Array```は変換に失敗してエラーが出てしまった。

## 参考文献
- [JavaScript: 配列上書きの速度比較2](https://qiita.com/mashuel/items/f39282c9960d1fb26440)
- [【JavaScript】配列・型付き配列・Map・Object 整数添字のアクセスで何が一番速いか対決](https://qiita.com/mikecat_mixc/items/7ce45d2cae728632a59e)