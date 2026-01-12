console.log("Hello World");
console.log("Hello JavaScript");
console.log(2+3);

var name = "Deva";
console.log(name); //Old way - avoid now

let age = 24;
//console.log(age);
age = 25;
console.log(age);

const mark = 78;
console.log(mark);
//mark = 98;
console.log(mark);

//String
let name1 = "latha";
console.log(name1);

let mark1 = 34;
let mark2 = 60.50;

let isAvailable = true;

let city;
console.log(city);

let state = null;
console.log(state);

let a = 10;
let b = 3;

console.log(a+b); //Arithmetic Operators
console.log(a-b);

let x = 10; //Assignment Operator
x += 5; //x=x+5
console.log(x);

console.log(a==b); //comparision operator

let newAge = 20;
console.log(age>18 && age<30);

let price = 1000;
let discount = 10; //10%

let finalPrice = price - (price * discount/100);
console.log(finalPrice);

newAge = 25;

if(newAge>=18)
{
    console.log("Eligible for vote");
}
else
{
    console.log("Not Eligible for Vote");
}

if(mark >= 90)
{
    console.log("Grade A");
}
else if(mark>=70)
{
    console.log("Grade B")
}
else if(mark>=60)
{
    console.log("Grade CS")
}
else if(mark>=50)
{
    console.log("Grade D")
}
else
{
    console.log("Fail");
}

if(age>=18 && age<=60)
{
    console.log("Eligible for work");
}

if(age>=18)
{
    if(age<=60)
    {
        console.log("Eligible for Job");
    }
}

let day = 3;

switch(day)
{
    case 1:
        console.log("Monday");
        break;
     case 2:
        console.log("Tuesday");
        break;
     case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
     case 5:
        console.log("Friday");
        break;
     case 6:
        console.log("Saturday");
        break;
     case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid Number");

}






