
// // let = obj = {
// //     id: 1,
// //     name : "Ali",
// //     age : 22,
// //     skill: {
// //         scrarch : true,
// //         python : true,
// //         html:true,
// //         css : true,
// //         js : false
// //     },
// // };

// // console.log(obj.child?.name);

// let text = "da yashayman";
// let text2 = 'qirgiziston'
// let str1 = 'O`zbekiston${text}'
// let str2 = 'O`zbekiston${text}'
// let str3 = `${text2}${text}`
// let str4 = String(2026)

// console.log(str1)
// console.log(str2)
// console.log(str3)
// console.log(str4)

// let str = "assalom \n\n\talaykum"
// console.log(str)

// 1
let user = { name: "Ali", address: { city: "Toshkent" } };
console.log(user.address?.city);

// 2
let user2 = {};
console.log(user2.address?.city); // undefined, xato bermaydi

// 3
let car = { model: "BMW" };
console.log(car.owner?.name);

// 4
let data = { items: [{ price: 100 }] };
console.log(data.items?.[0]?.price);

// 5
let person = { greet() { return "Salom"; } };
console.log(person.greet?.());
// 1
console.log(5 == "5");   // true

// 2
console.log(5 === "5"); // false

// 3
console.log(10 > 3);    // true

// 4
console.log(4 <= 4);    // true

// 5
console.log(7 != 8);    // true
