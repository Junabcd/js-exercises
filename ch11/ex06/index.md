# 問題11.6
メールアドレスの正規表現としては独自に実装をするのではなく、WHATWG制定の正規表現などを使用する。ただし、実用性を加味してあえてRFCに違反している部分もあるので、正規表現だけですべてのメールアドレスをチェックしない。  
HTML5パターンを超えた検証も必要になった場合は、自作するのではなく、メンテナンスされていて十分にテストされたライブラリを使用する。例えば、クォートされたローカルパートをサポートし、IPリテラルドメインや表示名のオプションを提供する```isEmail```関数を公開している```validator```パッケージなどである。  
アドレスが機能することを証明できる唯一のステップは配信なので、テストでは実際にメールアドレスを送信できるかといったチェックを行うことが大切である。  
メールアドレス検証は1つのパターンだけでなく、複数のパターンを検証する必要があるため、単一の関数ではなく、目的の違うレイヤーを積み重ねながら検証するのが良い。

## 参考文献
- [君はメールアドレスの正規表現を適当にググって使っていないか？](https://zenn.dev/igz0/articles/email-validation-regex-best-practices)
- [メールアドレスの正規表現、`\S+@\S+` で済ませていた自分へ。14ケースで全部踏み抜いた記録](https://qiita.com/ktdatascience/items/4f4f467d6046ceac8043)
- [結局 "メールアドレスの規格" ってどこ？](https://qiita.com/wingsys/items/5c00f5ff2e34a6b7ee10)
- [メールアドレスの検証にRegexを使うべきでない理由](https://blog.openreplay.com/ja/%E3%83%A1%E3%83%BC%E3%83%AB%E6%A4%9C%E8%A8%BC-regex/)
- [文字列が有効な電子メール形式であることを確認する方法](https://learn.microsoft.com/ja-jp/dotnet/standard/base-types/how-to-verify-that-strings-are-in-valid-email-format)