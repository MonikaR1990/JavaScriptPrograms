const nums = [1, 2, 3];

const newnums = [...nums,4,5];

console.log(newnums);  //spread

//Copy

const marks = [40, 50, 60];
const copyMarks = [...marks];

console.log(copyMarks);

copyMarks.push(70);

console.log(copyMarks);

const a = [1,2,3];
const b = [4,5,6];

const result = [...a,...b]; //merge

console.log(result);

const user = {name:"Deva", age:24};

const updateUser = {...user, city: "Chennai"};

console.log(updateUser);

function add(a, b, c)
{
    return a+b+c;
}

const numbers = [10,20,30];

console.log(add(...numbers)); //spread

//Rest

function total(...numbers)
{
    return numbers.reduce((sum,n)=>sum+n,0);
}

console.log(total(10,20,30));