const marks = [30, 40, 50, 60, 70];

let passMark = [];

for(let i = 0; i<marks.length; i++)
{
    if(marks[i]>=50)
    {
        passMark.push(marks[i]);
    }
}
console.log(passMark);
