// let arr =[];
// arr[0] = "Olma"
// arr[1]= "Uzum"
// arr[3] = "Nok"

// console.log(arr)
// let arr1 = [];
// let arr2 = Array();❌
// let arr = Array(5 ,2)
// arr[1] = 'Oxford'
// arr[3] = 'Algoritm'
// console.log(arr)

// let arr2 = Array("")
// console.log(arr2)\
// let arr = ["olma","Uzum","Olcha","Gilos"]
// for(let i = 0; i < Arr.length;i++) {
//     console.log(arr[i]);
// }

// console.log("==========================================")
// let j =0;
// while(j<arr.length) {
//     console.log(arr[j]);
//     j++
// }

// console.log("================================")

// let k= 0;
// do{
//     console.log(arr[k])
//     k++;
// }// for(let arr of nestedArr) {
//     for(let value of arr)
//        if(typeof(value) =="number"){
//          sum+=value;
//        }
// }
// console.log(sum)
// while(k < arr.length)
// console.log("=======================")
// console.log("______________________________")
// }
// for(let value of arr){
//     console.log(value)
// }

// let nestedArr = [
//     ["uzum",2,3],
//     [4,"olma",6],
//     [7, 8,"nok"]
// ]
// let sum = 0;



// uy ishi


let arr = [];     

arr[0] = "Olma";      
arr[1] = "Nok";      
arr[2] = "Uzum";      

console.log(arr);  

// 2 -misol

let nestedArr = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

let summa = 1;

for (let i = 0; i < nestedArr.length; i++) {
  for (let j = 0; j < nestedArr[i].length; j++) {
    summa *= nestedArr[i][j];
  }
}

console.log(summa);