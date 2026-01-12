let parent =
{
    company: "TCS",
    location: "Chennai"
};
/*
let child =
{
    name : "Raj"
}; */

//child.__proto__ = parent; //old way

let child = Object.create(parent); //COrrect and Modern Way
child.name = "Raj";

console.log(child.name);
console.log(child.company);
console.log(child.location); 

let baseTest =
{
    openBrowser()
    {
        console.log("Browser Opened");
    }
}

let loginTest = Object.create(baseTest);
loginTest.login = function()
{
    console.log("Login Success");
}

loginTest.openBrowser();
loginTest.login();

let user = 
{
    login()
    {
        console.log("user logged in");
    }
}

let admin = Object.create(user);
admin.deleteUser = function()
{
    console.log("delete user");
}

admin.login();
admin.deleteUser();

//ES6 class Inheritance
class Person
{
    greet()
    {
        console.log("Welcome");
    }
}

class Employee extends Person
{
    
    work()
    {
        super.greet();
        console.log("Working")
    }

}

let emp = new Employee();
emp.work();