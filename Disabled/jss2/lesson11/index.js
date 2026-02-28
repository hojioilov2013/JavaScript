
let arr = [3, 7, 10, 15];
console.log(arr.find(n => n > 8));

let users = [ 20,  25, 30];
console.log(users.find(u => u === 25));

let nums2 = [4, 6, 9, 11];
console.log(nums2.findIndex(n => n % 2 !== 0));

let names1 = [1,2,3];
console.log(names1.findIndex(n => n === 1));

let nums3 = [2, 5, 8, 5, 10];
console.log(nums3.findLastIndex(n => n === 5));

let nums4 = [1, 3, 5, 7];
console.log(nums4.findLastIndex(n => n === 4));

let nums5 = [10, 3, 7, 1];
nums5.sort((a, b) => a - b);
console.log(nums5);

let names2 = [1, 4, 6, 5, 3];
names2.sort();
console.log(names2);

