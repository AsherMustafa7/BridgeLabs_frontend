// ES6 Map Demonstration (FS_JS_DOC02 - Page 11)

const keyString = "a string";
const keyObj = {};
const keyFunc = function () {};

// Setting values in a Map
const myMap = new Map();
myMap.set(keyString, "value associated with 'a string'");
myMap.set(keyObj, "value associated with keyObj");
myMap.set(keyFunc, "value associated with keyFunc");

// Getting values & size
console.log("Map size:", myMap.size);
console.log("get(keyString):", myMap.get(keyString));
console.log("has(keyObj):", myMap.has(keyObj));

// Iterating over Map
console.log("\nIterating with for..of:");
for (const [key, value] of myMap) {
  console.log(`  ${String(key)} = ${value}`);
}

console.log("\nIterating with entries():");
for (const [key, value] of myMap.entries()) {
  console.log(`  ${String(key)} = ${value}`);
}

console.log("\nKeys:", [...myMap.keys()].map((k) => typeof k));
console.log("Values:", [...myMap.values()]);

// Merge two maps with spread operator (last key wins on collision)
const first = new Map([
  [1, "one"],
  [2, "two"],
  [3, "three"],
]);
const second = new Map([
  [1, "uno"],
  [2, "dos"],
]);
const merged = new Map([...first, ...second, [1, "eins"]]);

console.log("\nMerged Map:");
for (const [key, value] of merged) {
  console.log(`  ${key} => ${value}`);
}

// Delete and Clear
merged.delete(2);
console.log("Has key 2 after delete:", merged.has(2));
merged.clear();
console.log("Size after clear:", merged.size);
