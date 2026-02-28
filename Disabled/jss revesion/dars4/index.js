// //declaration
// function salomAyt (ismi,yosh) {
//     console.log(`salom,${ism} ${yosh} yoshli bola`)

// }
// //fuctionlar chaqirganda ishlaydi
// //expression
// salomAyt("Hojiakbar",13)
// const sayHello =function(ism,yosh) {
//     console.log(`salom, ${ism}${yosh} yoshli bola`);   
// }
// //arrow function
// sayHello("SHahobiddin",13)
// const Yoshaniqluvchi = (yosh) => {
//     console.log(`sani yoshing${yosh}`)
// }
// Yoshaniqluvchi(13)
// // declaration function bizga uni xoxlagan joytimizda ishlatimizga yordam beradi


// let AboutMe = {
//     key : value,
//     ism : "hojiakbar",
//     yosh : 13,
//     familya : "Oqilov",
//     gender : "Male",
//     maktab : 18,
//     sinf : "6-B",
     
// }

// let aboutMyBestFriend = {
//     key : value,
//     ism : "oydina",
//     yosh : 13,
//     familya : "Bahodirova",
//     gender : "Female",
//     maktab : 18,
//     sinf : "6-D",
     
// }
// let myFootBaller = {
//     name: "neymar",
//     surname : "junior",
//     number : "11",
//     position : "Lw",
//     club : "Santos",
//     national : "Brazil",
//     foot : "right",
//     goals : 347,
//     height: "1.76 cm"
// }

 let yil = prompt("Yil kiriting")

if (yil == "Qish") {
    console.log("-33 garadus")
} else if (yil == "Kuz") {
    console.log("0 gradus")
}else if (yil == "Bahor") {
    console.log("3 gradus")
}else if (yil == "Yoz") {
    console.log("+33 gradus")
}


let uyin = prompt('Balingizni kiriting') 

if (uyin < 10) {
    console.log("hech qanday bonus yoq")
} else if (uyin >= 50 && uyin <=100) {
    console.log("10 Bal qoshildi")
} else if (uyin >= 100 && uyin <=200) {
    console.log("20 ball qoshildi")
}

let son = prompt("son kiriting")

if (son == 5 % 3) {
    console.log("3 ga bolindi")
} else {
    console.log("bolinmadi")
}
let obj = {
    name : "Hojiakbar",
    age : 13
}
console.log(Object.keys(obj))
console.log(Object.values(obj))