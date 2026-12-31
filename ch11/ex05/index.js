export function detectFileType(buffer){
    const bytes = new Uint8Array(buffer); //引数をUint8Arrayで読む。AI指摘 => 範囲外はundefinedになるのでエラーにならない。
    //各シグネチャーのマジックバイトを配列に入れる
    const pdfBytes = [0x25, 0x50, 0x44, 0x46, 0x2d];
    const zipBytes = [[0x50, 0x4b, 0x03, 0x04],[0x50, 0x4b, 0x05, 0x06],[0x50, 0x4b, 0x07, 0x08]];
    const gifBytes = [[0x47, 0x49, 0x46, 0x38, 0x37, 0x61],[0x47, 0x49, 0x46, 0x38, 0x39, 0x61]];
    const pngBytes = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

    //各シグネチャーのマジックバイトと比較して判定する。
    if(judgeBytes(pdfBytes, bytes)){
        return "PDF";
    }

    for(let source of zipBytes){ //マジックバイトが複数あるので、ループで判定する
        if(judgeBytes(source, bytes)){
            return "ZIP";
        }
    }

    for(let source of gifBytes){ //マジックバイトが複数あるので、ループで判定する
        if(judgeBytes(source, bytes)){
            return "GIF";
        }
    }

    if(judgeBytes(pngBytes, bytes)){
        return "PNG";
    }

    return "UNKNOWN"
}

//マジックバイトと比較して判定する関数
function judgeBytes(sigArray, bytesArray){ //マジックバイトとバイナリデータを引数にする
    for(let i = 0; i < sigArray.length; i++){
        if(bytesArray[i] !== sigArray[i]){ //先頭から両方とも動かしながら一致しているか比較
            return false; //どれか1個でも外れたらfalse
        }
    }
    return true; //全部一致していたらtrue
}