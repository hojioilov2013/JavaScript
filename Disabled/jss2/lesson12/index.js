// let arr = ["Olma","Uzum","Nok","Olcha","Gilos"]

// // copywithin("target","StartIndex","EndIndex")
// arr.copyWithin(0,3)

// let a = Array(10)
// a.fill(5)
// let sum = 0;
// for(value of a){
//     value += sum
// }
// console.log(sum)

// let arr= [1,2,3,4,5,6,7,8,9,10]
// arr.copyWithin(0,5)
// console.log(arr)
[1, 2, 3].forEach(x => console.log(x * 2))

let a = [1, 2, 3].map(x => x + 1)

let b = [1, 2, 3, 4].filter(x => x % 2 === 0)

let c = [5, 8, 10].find(x => x > 6)

let d = [5, 8, 10].findIndex(x => x > 6)

let e = [1, 3, 5, 4, 2].findLastIndex(x => x % 2 === 0)

let f = [3, 1, 4, 2].sort((a, b) => a - b)

let g = [2, 4, 6].every(x => x % 2 === 0)

let h = [1, 3, 4].some(x => x % 2 === 0)

let i = [1, [2, [3]]].flat(2)

let j = [1, 2, 3].flatMap(x => [x, x * 2])

let k = [1, 2, 3, 4].fill(0, 1, 3)

let l = [1, 2, 3, 4, 5].copyWithin(0, 3)
