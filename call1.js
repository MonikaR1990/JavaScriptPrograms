let person1 = {name: "Deva"};
let person2 = {name: "Monika"};

function greet(city, state)
{
    console.log(this.name + " from " + city + " , " + state)
}

greet.call(person1, "Chennai", "TN");
greet.call(person2, "Trichy", "TN");