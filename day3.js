/*function greet()
{
    console.log("Hello JavaScript")
}

greet(); */
const mulyipy = function(a,b)
{
    return a * b;
}

console.log(mulyipy(2, 2));

//mulyipy = 20;

//console.log(mulyipy);

greet();

function greet()
{
    console.log("Hello JavaScript")
}




const message = () =>
{
    console.log("Hello from arrow function");
}
message();

const person = 
{
    name: "Monika",
    sayName: function()
    {
        console.log(this.name)
    }
} 

person.sayName();

const employee =
{
    name: "Deva",
    sysName: () => //arrow function looks outside
    {
       console.log(this.name); 
    }
    
}

employee.sysName();

function school(name, place)
{
    this.name = name;
    this.place = place;
}

const s1 = new school("SVS", "Trichy");
console.log(s1.name);
console.log(s1.place);



const college = (name, place) =>
{
    this.name = name;
    this.place = place; //Not able to create constructot in arrow function
};

const p1 = new college("JCET", "Trichy");
