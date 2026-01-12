const a = [1,2,3,4,5];
const b = [6,7,8,9,10];
const c = [11,12,13,[22,33,44]];

const deep = [1,[2,[3,[4]]]];
const results = a.concat(b);

console.log(results);

const part = results.slice(1,4); //start and end index

console.log(part);

const newArr = c.flat();
console.log(newArr);

const newArr1 = deep.flat(Infinity);
console.log(newArr1);

console.log(newArr1.reverse());

const e = [1,2,3,4,5];
e.fill(0,0,4);

console.log(e);

const d = [1]; //array.fill(value, start, end)
d.fill(0,0,5);

console.log(d);

let fruits = ["Banana", "Orange", "Apple", "Pine Apple", "Guva"];

console.log(fruits.sort());

console.log(fruits.includes("Apple"));

const words = ["Java", "Script","Array"]; //Array --> String
console.log(words.join());
console.log(words.join(" "));

console.log(words.toString()); //Array --> String (not able to separator custmize) 

console.log(fruits.indexOf("Apple")); //fetch element Index

console.log(fruits.indexOf("Grapes"));

//Indexof ==> left to Right
//LastIndexof ==> Right to Left







