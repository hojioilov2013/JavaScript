// let dottos = 
//  [  {id : 1,Text: "Non sotib ol", completed:false},
//     {id : 2,Text:"Dars qil",completed:true}
// ]
// let newarr = dottos.push(
//    {id:3,ism:"hojiakbar",yosh:13}
// )
// console.log(dottos)
// let obj1 = {
//     name :"Ali",;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;zzzzgvffffffxgtfxzfvgzvffdvfvfvdfdvfdfdfvdvf
//     age :20,
// }
// let obj2 = {
//     status : "Talaba",
//     location : "Namangan shaxar"
// }

// let action = (a,b) => {
//     let obj = Object.assign(a,b)
//     return obj.age % 2 ? `${obj.age} - bu toq son` : `${obj.age} - "bu juft son`
// }
// console.log(action(obj1,obj2))
let str = "A190r1tm"

const action = (data) =>{
    let matn = ""
    let raqam = ""
    for (let v of data) isNaN(v) ? (matn += v) :(raqam += v);
    return `matn = ${matn}, raqam = ${raqam}`
}
