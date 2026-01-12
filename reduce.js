const marks = [30, 40, 50, 60, 70];

const total = marks.reduce((acc,m)=>acc + m, 0);
console.log(total);

const highest = marks.reduce((acc,m)=>{
return m>acc?m:acc},marks[0]);

console.log(highest);


const result = marks.find(m=>m>40);
console.log(result);

//array.reduce(function(accumulator, currentValue), initialValue)


