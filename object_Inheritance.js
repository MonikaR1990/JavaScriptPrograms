//Object Inheritance using __proto__ (Basic way)

const parent = {
  house: "2BHK",
  car: "Swift"
};

const child = {
  bike: "Royal Enfield"
};

// inheritance
child.__proto__ = parent

console.log(child.car);
console.log(child.bike);
console.log(child.house);