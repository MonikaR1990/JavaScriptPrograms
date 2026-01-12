const person = 
{
    name: "Monika",
    age: 34,
    city: "Trichy"   
};

console.log(person.name);
console.log(person["age"]);


person.city="Chennai";

console.log(person.city); //const object value change allowed
/*
person =
{
    name: "Deva",
    age: 24,
    city: "Chennai"  
} //const object cannot reassign  */

console.log(person.name);

//new property add

person.state = "Tamilnadu";

console.log(person);

delete person.city;

console.log(person);

const employee = 
{
    name: "Bala",
    address:
    {
        city: "Trichy",
        pincode: 620001
    },
    email: "bala123@gmail.com",
};  //Nested Object

console.log(employee);

console.log(employee.address.city);

const users = 
[
    {name: "Monika", id: 101},
    {name: "Deva", id: 102},
    {name: "Priya", id: 103},
] //Array of Objects

console.log(users[2].name);

users.forEach(user=>
{
    console.log(user.name + "-" + user.id);
}
);

const company =
{
    name: "TCS",
    employees:
    [
    {name: "Monika", id: 101},
    {name: "Deva", id: 102},
    {name: "Priya", id: 103}
    ]
};

//CRUD Operation

let newuser = [
  { id: 1, name: "Monika", age: 25 },
  { id: 2, name: "Arun", age: 21 },
  { id: 3, name: "Priya", age: 22 }
];

//Create
newuser.push({id: 4, name: "Deva", age: 25});

newuser.unshift({id: 5, name: "Bala", age: 27});

//Read

console.log(newuser);

const u1 = newuser.find(u=>u.id==2);
console.log(u1);

const eligibel = newuser.filter(u=>u.age>=25)
console.log(eligibel);

//Update

const updateUser = newuser.find(u=>u.id==2);
if(updateUser)
{
    updateUser.age = 19;
}
console.log(updateUser);

console.log(newuser);

newuser = newuser.filter(u=>u.id!=3)

console.log(newuser); //delete using filter (best way)

newuser.pop();

console.log(newuser);  //pop

const indexuser = newuser.find(u=>u.id==1);

if(indexuser!== -1)
{
    newuser.splice(indexuser,1);
}

console.log(newuser);  