// let getData = function (num1,num2 = 0,num3 =0) {
//     console.log(num1 + num2 + num3)
// }
// getData(1,2,3)
// // 

//  for (let karra = 1;karra<=9;karra++){
//     for(let a = 1; a <=10;a++){
//         console.log(`${karra} * ${a} = ${karra * a}`);
        
//     }
// console.log("______________________________")
//  {}
// }

let baho = parseFloat(prompt("ballarni kiriting"))
let baho2 = parseFloat(prompt("ballarni kiriting"))
let baho3 = parseFloat(prompt("ballarni kiriting"))
let jami = (baho+baho2+baho3)/3
if(jami >90) {
    console.log("alo");
    
}
else if( jami<90 && jami >= 70) {
    console.log("yaxshi");  
}
else if(jami<70 && jami > 50  ) {
    console.log("qoniqarli");  
}
else{
    console.log("qoniqarsiz");
    
}