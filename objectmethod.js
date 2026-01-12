const person =
{
    name: "Deva",
    age: 24,
    city: "Chennai",
    greet: function()
    {
        console.log("Hello");
    }
};


person.greet();

//Common Object methods

console.log(Object.keys(person));

console.log(Object.values(person));

console.log(Object.entries(person));

//assign method

const obj1 = {a : 1};
const obj2 = {b : 2};

const result = Object.assign({}, obj1, obj2);

console.log(result);

//freeze

const account = {balance : 3000}
Object.freeze(account);

account.balance = 5000;
console.log(account.balance);

//seal

const car = 
{
    brand : "BMW"
};

Object.seal(car);


car.brand = "Audi";

car.Model = "A6";

console.log(car);

const employee =
{
    name: "Deva",
    salary: 45000,
    gerSalary()
    {
        return this.salary; //Access current object
    }
};

console.log(employee.gerSalary());

