let s = "JavaScript"
console.log(s.length);
console.log(s.toUpperCase());
console.log(s.toLowerCase());
console.log(s.charAt(1));
console.log(s.charCodeAt(0));
console.log(s[0]);

console.log(s.indexOf("Script"));
console.log(s.lastIndexOf("a"));
console.log(s.includes("Java")); 
console.log(s.startsWith("Java"));
console.log(s.endsWith("Script"));

console.log(s.slice(0,4)); //Java //Last end skip
console.log("Slice: " + s.slice(-6));

console.log(s.substring(0,4));

console.log(s.replace("Java", "Type"));

const a = "  Java   "

console.log(a.trim());

"Hello".concat(" ", "World");

const d = "Hello" + "World";

console.log(d);

console.log("5".padStart(3,0));
console.log("5".padEnd(3,0));

console.log("*".repeat(5))

console.log("abc123".match(/\d+/));

