const today = new Date();
console.log(today);

console.log(today.getDate());
console.log(today.getMonth()); //0
console.log(today.getFullYear()); //2026
console.log(today.getDay()); //5(Friday)
console.log(today.getHours());
console.log(today.getMinutes());
console.log(today.getSeconds());

const dob = new Date("2025-12-12");
console.log(dob);

//Date Set Method

const d = new Date();

d.setFullYear(2030);
d.setMonth(1);
d.setDate(25);

console.log(d);


const start = new Date("2026-01-01");
const end = new Date("2026-01-10");

const diff = end - start;
const days = diff / (1000 * 60 * 60 * 24);

console.log(days);