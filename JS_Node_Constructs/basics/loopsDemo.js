// Repetition Constructs: for, for..of, while, do..while
const dogs = ["Bulldog", "Beagle", "Labrador"];

// Standard for loop
let allDogsFor = "";
for (let i = 0; i < dogs.length; i++) {
  allDogsFor += dogs[i] + " ";
}
console.log("Old for loop:", allDogsFor.trim());

// ES6 for..of loop
let allDogsForOf = "";
for (const dog of dogs) {
  allDogsForOf += dog + " ";
}
console.log("New for..of loop:", allDogsForOf.trim());

// while loop
let i = 0;
let allDogsWhile = "";
while (i < dogs.length) {
  allDogsWhile += dogs[i] + " ";
  i++;
}
console.log("while loop:", allDogsWhile.trim());

// do..while loop
let j = 0;
let allDogsDoWhile = "";
do {
  allDogsDoWhile += dogs[j] + " ";
  j++;
} while (j < dogs.length);
console.log("do..while loop:", allDogsDoWhile.trim());
