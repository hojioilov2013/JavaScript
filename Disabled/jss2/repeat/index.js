// let sum = 0
// for(let i =1; i <10; i++) {
//     sum += i
// }
// console.log(sum)
// let i = 0;

// while ( i <10 ){
//     sum += i
//     i++
// }
// console.log(sum)
// do{
//     sum += i;
//     i++
// }
// while(i <10)
//     console.log(sum)
// let obj = {
//     ism : "ali",
//     yosh:20,
// }
// let cloneobj = Object.assign({},obj)
// cloneobj.yosh = 22;
// console.log(obj)
// console.log(cloneobj)

function Person(ism,yosh,shaxar) {
    this.ism = ism;
    this.yosh = yosh;
    this.shaxar = shaxar
}

let obj = new Person("Ali",20,"Namangan shaxar")
for (let key in obj){
    console.log(obj[key])
}
let {ism,yosh,shaxar} = obj;
console.log(ism,yosh,shaxar)