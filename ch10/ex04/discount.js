export function calc(price, rate){ //割引計算
    return Math.floor(price * (100 - rate) / 100); //整数のまま計算して、最後に100で割ることで1円単位のずれが生じないようにする。（AI指摘）
}