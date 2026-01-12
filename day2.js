for(let i = 1; i<=5; i++)
{
    console.log(i);
}

let i = 1;

while(i<=5)
{
    console.log(i);
    i++;
}

do
{
    console.log(i);
    i++;
}
while(i<=5);

let fruits = ["Apple", "Orange", "Mango"]
for(let fruit of fruits)
{
    console.log(fruit);
}

let student = {
    name : "Ravi",
    age : 20,
    city : "Chennai"
};

for(let key in student)
{
    console.log(key);
}

for(let key in student)
{
    console.log(student[key]);
}

for(let i = 1; i<=5; i++)
{
    if(i==3)
    {
        break;
    }
    console.log(i);
}
for(let i = 1; i<=5; i++)
{
    if(i==3)
    {
        continue;
    }
    console.log(i);
}

