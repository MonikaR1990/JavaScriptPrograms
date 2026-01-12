let person1 = 
{
    name: "Monika", //value 
    address:  //A123 (refrence)
    {
        city: "Trichy"
    }
}

let person2 = {...person1};

console.log(person2.name);

person2.name = "Deva";
person2.address.city = "Chennai";

console.log(person1.name);
console.log(person1.address.city);


let students = [

    {name: "Latha", age: 26}, //A1 = Latha , 26
    {name: "Sasi", age: 25}, //A2 = Sasi, 25

];

let copyStudents = [...students];

console.log(copyStudents[0].name, copyStudents[0].age);
console.log(copyStudents[1].name, copyStudents[1].age);

copyStudents[0].name = "Meena";
copyStudents[0].age = 27;

console.log(copyStudents[0].name, copyStudents[0].age);


let notebook1 =
{
    owner : "Monika", //Primitive
    notes : ["Java", "Javascript"]
}

let notebook2 = {...notebook1};

notebook2.owner ="Deva";
notebook2.notes.push("Python");

console.log(notebook1.owner); //Deva
console.log(notebook1.notes); //[Java, Javascript, Python]