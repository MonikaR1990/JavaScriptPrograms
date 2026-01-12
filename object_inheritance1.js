const parent = {
  company: "TCS",
  salary() {
    return 50000;
  }
};

const child = Object.create(parent);
child.name = "Ravi";

console.log(child.name);        // Ravi
console.log(child.company);     // TCS
console.log(child.salary());    // 50000
