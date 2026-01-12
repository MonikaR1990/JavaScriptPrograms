const arr = [1,2,3];
console.log(arr.constructor);
console.log(arr.length);

//Array Methods
let fruits = ['Apple', 'Banana', 'Orange','Mango', 'Grapes'];
console.log("Before push: " + fruits);

fruits.push("Cherry");
console.log("After push: " + fruits);

fruits.pop();
console.log(fruits);
fruits.unshift('Papaya');
console.log("After unshift:", fruits);
fruits.shift();
console.log("After shift:", fruits);
fruits.splice(1,1);
console.log(fruits);
fruits.splice(1, 0, 'Banana', 'Guva');
console.log("After splice add:", fruits);


