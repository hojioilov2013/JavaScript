let arr = []
let obj1 = {
  id: 1,
  ism: "abubakr",
  familiya: "baxodirov",
  yosh: 13,
  manzil: "lola",
  tel_raqam: "+998 99 111 22 33",
};
let obj2 = {
  id: 2,
  ism: "Abdulloh",
  familiya: "Mamadaliyev",
  yosh: 13,
  manzil: "G'uncha",
  tel_raqam: "+998 77 326 00 18",
};
let obj3 = {
  id: 3,
  ism: "Abdukomil",
  familiya: "Ahmadaliyev",
  yosh: 12,
  manzil: "Lola",
  tel_raqam: "+998 77 190 48 75",
};
let obj4 = {
  id: 4,
  ism: "Abrorbek",
  familiya: "Ibragimov",
  yosh: 15,
  manzil: "Pahlavon",
  tel_raqam: "+998 77 777 55 54",
};
let obj5 = {
  id: 5,
  ism: "Osimtoy",
  familiya: "Nasimov",
  yosh: 14,
  manzil: "Hamza",
  tel_raqam: "+998 77 008 17 67",
};
let obj6 = {
  id: 6,
  ism: "Azizbek",
  familiya: "Kerezov",
  yosh: 14,
  manzil: "Paxtakor",
  tel_raqam: "+998 99 645 82 87",
};
const add = (data) =>{
  arr.push(data)  
}

add(obj1)
add(obj2)
add(obj3)
add(obj4)
add(obj5)
add(obj6)
// const update = (data) => {
//     let newarr = data.map((obj =>){
//     if(obj1.id ===1){
//         obj.ism = "Abubakr"
//         obj.familiya = "Boxodirov"
//         obj.manzil = "Lola"
//         obj.tel_raqam = "+998 99 111 22 33"
//     }
//     return obj;
// });
// }

const  deleteUser = (data,userId) => {
    let newArr = data.filter((odam) => odam.id !== userId);
    return newArr;
}
// console.log(deleteUser(arr,6))

console.log(arr)

// const tel = update(arr)
// let newArr = data.s((data,userId) =>{
//     if(tel.tel_raqam !== " +998 90"){  }
// })
const read = (obj) =>{
    let newArr = obj.filter((value) => (value.familiya.endsWith("ev")))
    return newArr
}
console.log(read(arr)) 
