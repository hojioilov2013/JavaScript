// 2 - charAT indexdagi xarfni chiqazib beradi
// 3 - toUPPERCase matndagi hamma  harflarni okichik qilib beradi
// 4 - toLowerCase matndagi hamma harflarni kichik qilb beradi
// 5 - trim boshida va ohiridagi bosh joylarni (probellarni) olib tashaydi
//6 - includes  matn ichida bor yoki yoqligini aniqlab beradi
// 7 - startsWith matn shu bilan boshlandim deb tekshiradi
// 8 - endsWith - matnni oxiri shu bilan tugaydimi deb tekshiradi
//9 - indexOf  birinchi uchragan belgini indexini chiqaradi
// console.log(str[-1])
// console.log(str.charAt(-1))
// console.log(str.at(-1))
// console.log("A".charCodeAt());
// console.log(str.charCodeAt(1));
// console.log("A".charCodeAt().toString(2));
// console.log(str.at(-1).charCodeAt());
// console.log("salom "  +  "alik");
// console.log("assalomu" .concat("aleykum","O'quchilar"));

let str ="Algoritm";

console.log(str.includes("O"));

console.log(str.startsWith("Al"));
console.log(str.endsWith("tm"))

console.log(str.indexOf("r"));
console.log(str.indexOf("w"))
console.log(str.lastIndexOf("r"))
console.log(str.lastIndexOf("w"))

console.log(str.indexOf("l"))
console.log(str.lastIndexOf("l"))