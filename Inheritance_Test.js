class Persons
{
    walk()
    {
        console.log("Walking");
    }
}

let CanWork = 
{
    work()
    {
        console.log("Working");
    }
}

let CanStudy = 
{
    study()
    {
        console.log("Studying");
    }
}


let CanEat = 
{
    eat()
    {
        console.log("Eating");
    }
}

let CanSleep =
{
    sleep()
    {
        console.log("Sleeping");
    }
}

class Employees extends Persons
{
    
}


Object.assign(Employees.prototype, CanWork, CanEat, CanSleep);

let emp = new Employees();
emp.walk();
emp.work();
emp.eat();
emp.sleep();

class Students
{

}

Object.assign(Students.prototype ,CanEat, CanSleep, CanStudy)

let stud = new Students();
stud.eat();
stud.sleep();
stud.study();
stud.work();


