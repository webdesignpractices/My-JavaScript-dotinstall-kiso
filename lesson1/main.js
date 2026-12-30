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
/*let price = 150; //=は代入演算子と呼ばれる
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
console.log(price * 140 * rate);*/

//11文字列の扱いについて
/*console.log('It is a pen.'); //ダブルクォーテーションでも可

console.log('It\'s a pen.');
console.log("It's a pen.");
console.log("It's \na \npen."); //\nで改行を表示
11*/

//12文字列の操作
//My name is Taro Yamada, call me Taro!

/*const fname = 'Taro';
const lname = 'Yamada';

console.log('My name is ' + fname + ' ' + lname + ', call me ' + fname + '!');
console.log(`My name is ${fname} ${lname}, call me ${fname}!`); //テンプレートリテラル表記
12*/

//13数値と文字列の認識

/*const n = prompt('Any number?'); //promptは文字列を受け取る
console.log(n + 10); //n=5のとき510

console.log(Number(n) + 10); //n=5の時15
13*/

//15,16if..elseでの条件分岐
/*const score = Number(prompt('Any number?'));
if (score >= 90) {
    console.log('A!');
} else if (score >= 70) {
    console.log('B!');
} else {
    console.log('C!');
}
15,16*/

//17switchで条件分岐
/*const color = prompt('Any color?');

switch (color) {
    case 'red':
        console.log('Stop!');
        break;
    case 'yellow':
        console.log('Slow down!');
        break;
    case 'blue':
    case 'green':
        console.log('Go!');
        break;
    default:
        console.log('Wrong color');
        break;
}
17*/

//18,19forの仕組み
/*for(let i = 0; i < 3; i++){
    //console.log('Hello!');
    console.log(`${ i }: Hello!`);
}
18,19*/

//20forの中でforを使ってみよう

/*const rate = 1.1;

for(let price = 150; price<=160; price++){
    console.log(`Price: ${ price }`);
     for(let amount = 120; amount<=140; amount+=10){
        console.log(price * amount * rate);
     }

}
20*/

//21whileで反復処理をしてみよう
/*let command = Number(prompt('Menu 1, 2, 3 or 0 to exit'));

while(command !== 0){
    console.log(`Menu ${command} processed.`);
    command = Number(prompt('Menu 1, 2, 3 or 0 to exit'));
}
21*/

//22do...whileを使ってみよう

/*let command;

do{
    command = Number(prompt('Menu 1, 2, 3 or 0 to exit'));
    if(command === 0){
        console.log('Exited');
    }else{
        console.log(`Menu ${command} processed.`);
    }
    
} while( command !==0 );
22*/

//23break,continueを使ってみよう
/*let amount = 100;

for(let year = 1; year<=30; year++){
    amount *= 1.05
    if(amount < 200){
        continue;
    }
    if(amount > 300){
        break;
    }
    console.log(`Year ${ year }: ${amount}`);
}
23*/

//24条件（三項）演算子を使ってみよう
/*const score = Number(prompt('Score?'));
const result = score > 80 ? 'A' : 'B'; //三項演算子

console.log(result);
24*/

//25論理演算子
/*const english = Number(prompt('English?'));
const math = Number(prompt('Math?'));

if( english >= 80 && math >= 80){
    console.log('A!');
} else {
    console.log('B!');
}
25*/

//26 スコープの仕組みを理解しよう
/*let x = 10;

{
    //let x = 20; //宣言したときのみローカルスコープ
    x = 20 //グローバルスコープ
    console.log(x); 
}

console.log(x); //20
26*/

//27 複数のスクリプトを読み込む場合の注意点

{
    const x = 10;
    console.log(x);
}

