'use strict';
//出力
/*console.log(100);
console.log(-2.5);
console.log(10);

console.log(1.2e4);
console.log(1.2e-4);*/

//演算について
/*console.log(10 + 3);
console.log(10 - 3);
console.log(10 * 3);
console.log(10 ** 3);
console.log(10 / 3);
console.log(10 % 3);

console.log(10 + 2 * 3);
console.log((10 + 2) * 3);*/

//定数を使ってみよう
/*console.log(150 * 120 * 1.1);
console.log(150 * 130 * 1.1);
console.log(150 * 140 * 1.1);*/

//変数→再代入可
let price = 150; //=は代入演算子と呼ばれる
//定数
const rate = 1.1;

console.log(price * 120 * rate);
console.log(price * 130 * rate);
console.log(price * 140 * rate);

// price = 151; 
// price = price + 1;
// price += price;
price ++; 

console.log(price * 120 * rate);
console.log(price * 130 * rate);
console.log(price * 140 * rate);



