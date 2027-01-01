export function isEmailAddress(address){
    //文字列であることをチェックする
    if(typeof address !== "string"){
        return false;
    }
    //RFC 5321のメールアドレスはパス全体で最大256文字 => 「<>」を含めて256文字なので文字列としては254文字まで
    if(address.length > 254){
        return false;
    }
    //「@」で区切ってローカルパートとドメインの2つに分かれるか
    if(address.split("@").length !== 2){
        return false;
    }
    const localPart = address.split("@")[0]; //ローカルパート
    const domain = address.split("@")[1]; //ドメイン
    //ローカルパートは最大64文字（RFC 5321）
    if(localPart.length > 64){
        return false;
    }
    //ドメインは最大255文字（RFC 5321）
    if(domain.length > 255){
        return false;
    }
    //dot-atom形式の正規表現をpatternとして使用する
    const pattern = /^[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*$/;
    //ローカルパートがdot-atom形式かチェック
    if(!pattern.test(localPart)){
        return false;
    }
    //ドメインがdot-atom形式かチェック
    if(!pattern.test(domain)){
        return false;
    }
    //全部通ったら正しいメールアドレス形式としてtrueを返す
    return true;
}