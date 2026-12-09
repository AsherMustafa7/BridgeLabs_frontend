// Sequence Practice Problems (FS_JS_PP01 - Page 12)

console.log("=== Sequence Practice Problems ===");

// 1. Random Function to get Single Digit (0-9)
const singleDigit = Math.floor(Math.random() * 10);
console.log("1. Single Digit Random Number:", singleDigit);

// 2. Random to get Dice Number between 1 and 6
const dice1 = Math.floor(Math.random() * 6) + 1;
console.log("2. Random Dice Number (1-6):", dice1);

// 3. Add two Random Dice Numbers and Print the Result
const dice2 = Math.floor(Math.random() * 6) + 1;
console.log(`3. Sum of Two Dice (${dice1} + ${dice2}):`, dice1 + dice2);

// 4. Read/Generate 5 Random 2-Digit values (10-99), then find their sum and average
const twoDigitNums = [];
let sum = 0;
for (let i = 0; i < 5; i++) {
  const num = Math.floor(Math.random() * 90) + 10;
  twoDigitNums.push(num);
  sum += num;
}
const avg = sum / twoDigitNums.length;
console.log("4. 5 Random 2-Digit Numbers:", twoDigitNums, "| Sum:", sum, "| Avg:", avg.toFixed(2));

// 5. Unit Conversion
// a. 1ft = 12 in then 42 in = ? ft
const inches = 42;
const feet = inches / 12;
console.log(`5a. ${inches} inches = ${feet} feet`);

// b. Rectangular Plot of 60 feet x 40 feet in meters (1 ft = 0.3048 m)
const FT_TO_METERS = 0.3048;
const lengthMeters = 60 * FT_TO_METERS;
const widthMeters = 40 * FT_TO_METERS;
const plotAreaSqMeters = lengthMeters * widthMeters;
console.log(
  `5b. 60ft x 40ft plot = ${lengthMeters.toFixed(2)}m x ${widthMeters.toFixed(2)}m (${plotAreaSqMeters.toFixed(2)} sq.m)`
);

// c. Area of 25 such plots in acres (1 acre = 43560 sq.ft)
const singlePlotSqFt = 60 * 40;
const totalSqFt = singlePlotSqFt * 25;
const totalAcres = totalSqFt / 43560;
console.log(`5c. Area of 25 plots = ${totalAcres.toFixed(4)} acres`);
