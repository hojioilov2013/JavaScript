// 1 - ozgaruvchilar - let , const, (var)/////

// 1 - let ozgaruvchisi : ma'lumotni saqlash uchun qutu, qiymatni keyin ozgartirish mumkin

let userName = 'Xojiakbar'
console.log(userName)

userName = 'Xoji'
console.log(userName)

// 2 - const : ozgarmas quti, bir marta qiymat beriladi va keyinchalik ozgartirb bolmaydi.

const year = 2013 //ozgarmas

//3 -var : eski usul,Hozir kam ishlatiladi.let kabi ishlaydi,leki kutilmagan  
// xatolarga sabab bolshi mumkin
var lastName = 'oqilov' // ozgaradi lekin kutilmaagan xatlarga sabab bolishi mumkin
console.log(lastName)

lastName = 'soliyev'
console.log(lastName)



///// 2 - brauzer dialog oynalari - alert() prompt() confirm() ///
//1 - alert ; ogoxlantiruvchi oyna. foydalanuvchi xabar korsatadi. faqat "ok" tugmasi bor.
alert("javascriptga xush kelibsiz")

//2 - prompt ;foydalanuvchi ma'lumot sorayadi va foydlanuvchi kiritgan qiymatni qaytaradi agar bekor qilsa null(bosh qiymat) qaytaradi

let studentName = prompt('ism kiriting') //string
console.log(`bu oqovchini ismi ${studentName}`)

let age = +prompt('yosh kiriting') //number
console.log(`bu oquvchini yoshi ${age}`)

//3 - confirm : tasdiqlash oynasi."ok" bosilsa (true),"cancel" bosilsa (false) qaytaradi.
let isDatatrue = confirm('olingan malumotlar tugrimi?')
console.log(`olingan malumotlar ${isDatatrue}`);

