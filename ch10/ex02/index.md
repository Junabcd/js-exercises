# 問題10.2
## AMD
CJSは当初そのモジュールシステムをブラウザで利用することを想定していなかった。そこで、ブラウザでも利用可能なモジュールシステムとしてAMD(Asynchronous Module Definition)という仕様が考案された。  
```JS
// definie(モジュール名、[依存関係]、func(依存関係のモジュール))
define('Module1', [], function() {
  function func(a, b) {
    return a * b;
  }
  return func;
});

define('Module2', ['Module1'], function(module1) {
  function func() {
    // 15
    return module1(3,5);
  }
  return func;
});
```
モジュールは```definie(モジュール名、[依存関係]、func(依存関係のモジュール))```のように定義する。  
他の依存関係(モジュール)をインポートし手使いたいときは第二引数に、そのモジュール名を含める。  
AMDの課題の課題としては以下がある。
- 記述が冗長
- サーバ側と互換性がない
- パフォーマンスに影響がある => たくさんの細かいファイルをロードするのでHTTP1.1においてはパフォーマンスに影響する  

## UMD
Universal Module Definition の略。モジュールが、グローバルオブジェクト(IIFE)、CommonJS、AMDどの形式で書かれていても、利用できるようにした形式。UMDは規格というよりもデザインパターン。
```JS
(function (root, factory) {
    // 環境に応じてモジュールを定義する。
    if (typeof define === 'function' && define.amd) {
        // AMD環境（非同期モジュール定義）の場合、define関数を使用
        define(['Module1'], factory);
    } else if (typeof module === 'object' && module.exports) {
        // CommonJS環境（Node.jsなど）の場合、exportsオブジェクトを使用
        module.exports = factory(require('Module1'));
    } else {
        // 上記以外の環境（通常はブラウザ）の場合、グローバルオブジェクトにモジュールを追加
        root.Module2 = factory(root.Module1);
    }
}(typeof self !== 'undefined' ? self : this, function (Module1) {
        // Module1の呼び出し
        const num = Module1’(3, 5)
        return num
}));
```

## System.register
ES6で登場したModuleシステム(ESM構文)をES5(ESMができる前のJavascriptの規格)でも使えるようにするためのモジュール記法。systemjsをモジュールローダとして使う場合などに用いる。
```JS
System.register(['dependency'], function (_export, _context) {
  var dep;
  return {
    setters: [function (_dep) {
      dep = _dep;
    }],
    execute: function () {
      _export({
        name: 'value'
      });
    }
  };
},/*optional metas*/ [
  /*optional meta for dependency*/ {assert: {type: 'javascript'}},
]);
```

## 参考文献
- [JavaScriptのモジュールについてまとめてく: 歴史編](https://zenn.dev/ebi_yu/scraps/db4c7d1f3e883a)
- [JavaScriptモジュールシステムのこれまでとこれから](https://qiita.com/riku_takeuchi/items/4fd0bca8a99ac14aed45)
- [JavaScript モジュール](https://developer.mozilla.org/ja/docs/Web/JavaScript/Guide/Modules)