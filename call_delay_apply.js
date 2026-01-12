function speak()
{
    console.log(this.name, " is Speaking")
}

let person =
{
    name: "Monika"
};

speak.call(person); //CallInstant Execution

//Bind
let remindMe = speak.bind(person);

setTimeout(remindMe,5000); //bind() = delayed but fixed

//apply

function messaging(lang, city)
{
    console.log(this.name, " types in ", lang, " from ", city); 
}

let personNew = {name : "John"};

messaging.apply(personNew,["Tamil", "Chennai"]); //apply = call + argument list


function order(item1,item2,item3)
{
    console.log(this.customer, "Ordered", item1, item1, item3)
}

let customer = 
{
    customer: "Deva"
};

order.apply(customer,["Dosai","Pongal", "Poori"])