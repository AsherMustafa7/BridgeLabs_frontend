// ES6 Array Demonstration (FS_JS_DOC02 - Page 4)

const origDogs = ["Bulldog", "Beagle", "Labrador"];
const cats = ["American Curl", "Bengal"];
const birds = ["Falcons", "Ducks", "Flamingoes"];

// Array Copy Elements
const slicedDogs = origDogs.slice(1, 2);
const copyDogs = [...origDogs];
const dogs = origDogs.slice(0);

// Stack Functions (LIFO): Push and Pop
const pushDog = dogs.push("Golden Retriever");
const popDog = dogs.pop();
dogs[dogs.length] = "Poodle";

// Add and Remove from First (unshift / shift)
const addFirst = dogs.unshift("Golden Retriever");
const shiftDog = dogs.shift();

// Atomic add and remove elements (splice)
dogs.splice(2, 1, "Pug", "Boxer");

// Array Function - Concat, Spread, Slice and Sort
const animals = dogs.concat(cats, birds);
const newAnimal = [...dogs, ...cats, ...birds].toString();
const sortDog = dogs.slice(0).sort();

// Array Destructuring
function scanArray([first, second]) {
  console.log("Scan (destructured):", first, ",", second);
}
scanArray(animals);

const joinAnimals = animals.join(" ");
let allAnimals = "";
for (const animal of animals) {
  allAnimals += animal + " ";
}

console.log("Original Dogs:", origDogs);
console.log("Sliced Dogs:", slicedDogs);
console.log("Copy Dogs (spread):", copyDogs);
console.log("Push length:", pushDog, "| Popped:", popDog, "| Unshift length:", addFirst, "| Shifted:", shiftDog);
console.log("Modified Dogs:", dogs);
console.log("Sorted Dogs:", sortDog);
console.log("Concat/Spread Animals:", newAnimal);
console.log("Joined Animals:", joinAnimals);
console.log("All Animals (for..of):", allAnimals.trim());
