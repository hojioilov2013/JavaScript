
//     // for(let a = 1; a <=10;a++){
//     // if(a % 2 === 1){
//     //     console.log("bu toq son")
//     // }
//     // else{
//     //     console.log("bu juft son")
//     // }
//     // console.log(a)
//     // }
    
//     // while

//     // let obj = [
//     //     {id : 1,ism:"Abdulloh",yosh:12},
//     //     {id : 2,ism:"Abdukomil",yosh:12},
//     //     {id : 3,ism:"abrorbek",yosh:14},
//     //     {id : 4,ism:"Azizbek",yosh:13},
//     //     {id : 5,ism:"abubakr",yosh:12},
//     //     {id : 6,ism:"Hojiakbar",yosh:13},
//     //     {id : 7,ism:"osimbek",yosh:14},
//     //     {id : 8,ism:"madinabonu",yosh:12},
    
//     // let create = (data) => {
//     //    let newarr = data.filter((obj) =>{ 
//     //        if( obj.yosh >= 13)
//     //         return obj;
//     //     }) 
//     //     return newarr;
//     // }
//     // console.log(create(obj)) 

//     // let create = (data) => {
//     //    let newarr = data.filter((obj) =>{ 
//     //        if( obj.ism.length >= 8)
//     //         return obj;
//     //     }) 
//     //     return newarr;
//     // }
//     // console.log(create(obj)) 

// //     let arr = [1,5,24,7,53,2,45,96,43,23,15,62,34,55];
// //   let newarr =   arr.map((a)=>{
// //         if(a % 2 === 0){
// //       return      a  / 2
// //         } return a
// //  })
// //     console.log(newarr)

// let obj = {
//   ism : "MaCbook",
//   narx : "1000",
//   sonii : 20
// }

// let summa = 1;

// for (let key in obj) {
//   if (!isNaN(obj[key])) {
//   summa *= obj[key]
//   }
// }

// console.log(summa); 

// let arr = [1,1,2,3,4,5,6,6]
// let arrr = [55,55,32,110,110,99,99]

// const ff = (data) => {
//     x
// }

// console.log(ff(arr));

let arr = [1, 1, 2, 3, 4, 4, 5, 6, 6]
let arr2 = [55, 55, 32, 110, 110, 99, 99]

function hojiakbar(data) {
    let newArr = []
    for(let v of data){
        if(data.findIndex((n)=>n===v) === data.findLastIndex((n)=>n===v)) newArr.push(v)
    }
    return newArr
}

console.log(hojiakbar(arr))
console.log(hojiakbar(arr2))