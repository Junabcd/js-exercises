// f はオブジェクトを1つ引数に取る関数
export function cache(f) {
  // この関数を実装する
  // キャッシュの記録をWeakMapに残す。
  const wm = new WeakMap();
  function cacheCheck(obj){
    if(wm.has(obj)){
      return wm.get(obj);
    }
    const result = f(obj);
    wm.set(obj, result);
    return result;
  }
  return cacheCheck;
}

export function slowFn(obj) {
  // 時間のかかる処理
  // {n:数値}の場合にフィボナッチ数列に投げる（数値の検証もする）ものとする。
  if((obj === null) || (typeof obj !== "object")){ //渡されるものがオブジェクトでnullでないもの
    throw new TypeError("obj is not an object");
  }
  if(!Object.hasOwn(obj, "n")){
    throw new TypeError("obj doesn't have n");
  }
  if((!Number.isInteger(obj.n)) || (obj.n < 0)){
    throw new TypeError("obj.n is not a non-negative integer");
  }
  return fib(obj.n);
}

// フィボナッチ数列を計算する関数
function fib(n){
  if(n === 0 || n === 1){
    return n;
  }
  return fib(n - 2) + fib(n - 1);
}

// cachedSlowFnを同じ引数で複数回呼び出すと、2回目以降はキャッシュが返る
const cachedSlowFn = cache(slowFn);
