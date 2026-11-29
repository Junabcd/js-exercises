export function any(...funcs){ //関数を複数渡せるように残余パラメーターで渡す
    if(!funcs.every(fn => typeof fn === "function")){ //関数以外が渡されたらエラーにする。[]は何もしない。
        throw new TypeError("All arguments must be functions.");
    }
    function check(...values){ //渡された関数に対してさらに引数を渡す
        return funcs.some(fn => fn(...values)); //渡された関数を渡された引数で実行していずれかがtrueか判断する。
    }
    return check; //関数自体を返す。変数などに渡して変数(引数)のようにして使えるようにする。クロージャー
}

export function catching(fn, handler){ //2つの関数を渡す。2つ目は例外処理用の関数
    if((typeof fn !== "function") || (typeof handler !== "function")){ //どちらも関数であることをチェックする。
        throw new TypeError("All arguments must be functions.");
    }
    function safeFn(...values){ //渡された関数に対してさらに引数を渡す
        try{
            return fn(...values); //1つ目の関数を実行する。
        }
        catch (e){ //例外が発生した場合
            return handler(e); //例外を2つ目の関数に渡して例外処理を行う。
        }
    }
    return safeFn; //関数を返す。

}