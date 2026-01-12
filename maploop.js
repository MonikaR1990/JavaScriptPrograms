const prices = [100,250,500];

let finalPrice = [];

for(let i = 0; i<prices.length;i++)
{
   finalPrice.push(prices[i]+prices[i]*0.18);
}
console.log(finalPrice);
console.log(prices);


const marks = [40,45,70,75,35];

let finalMark = [];

for(let i = 0;i<marks.length;i++)
{
    finalMark.push(marks[i]+5);
}

console.log(finalMark);



//tax => 18%




//map()


//Old Array --> map() --> New Array 