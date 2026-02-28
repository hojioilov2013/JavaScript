// let arr = ["algoritm","oxford","oxford (kosonsoy filial)"];

// let str = arr.join("")
// console.log(str.length)

    
// // console.log(arr.join("").length)
// summa = 0;
// // for(let value of arr) {
    // //     console.log(parseFloat)
// // }
// if(arr.includes(".")) {
// summa += arr
// }
// console.log(arr)

// let arr = [1,3.2,5,4,6.3,7,1.4,2.9]
// let sum = 0;
// for (let num of arr) {
//     if (!Number.isInteger(num)){
//         sum += num;
//     }
// }
                                                                                                                                                                                                                                                                                                                                                                                                                                                                
// console.log(sum)

let arr =[true,"20",{name:"eshmat"},false,null,undefined,3.9,10];
let summa = 0;

for(let num of arr){
 if(!isNaN(parseFloat(num))){
    summa += parseFloat(num)
 }
}
console.log(summa)
console.log("🤍💛🤎💜💚")