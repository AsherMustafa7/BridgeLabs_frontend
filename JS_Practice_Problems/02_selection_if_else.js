// Selection Practice Problems with if & else (FS_JS_PP01 - Page 14)

console.log("=== Selection Practice Problems (if & else) ===");

// 1. 5 Random 3-Digit values (100-999) -> output minimum and maximum
const threeDigitNums = [];
for (let i = 0; i < 5; i++) {
  threeDigitNums.push(Math.floor(Math.random() * 900) + 100);
}
let minVal = threeDigitNums[0];
let maxVal = threeDigitNums[0];
for (let i = 1; i < threeDigitNums.length; i++) {
  if (threeDigitNums[i] < minVal) minVal = threeDigitNums[i];
  if (threeDigitNums[i] > maxVal) maxVal = threeDigitNums[i];
}
console.log("1. 5 Random 3-Digit Values:", threeDigitNums, "| Min:", minVal, "| Max:", maxVal);

// 2. Day & Month from CLI -> true if between March 20 and June 20, false otherwise
const day = parseInt(process.argv[2], 10) || 25;
const month = parseInt(process.argv[3], 10) || 4;
let isBetween = false;
if (month === 3 && day >= 20 && day <= 31) {
  isBetween = true;
} else if (month === 4 && day >= 1 && day <= 30) {
  isBetween = true;
} else if (month === 5 && day >= 1 && day <= 31) {
  isBetween = true;
} else if (month === 6 && day >= 1 && day <= 20) {
  isBetween = true;
}
console.log(`2. Date (day=${day}, month=${month}) between Mar 20 & Jun 20:`, isBetween);

// 3. Leap Year check (4-digit year, divisible by 4 and not 100 unless divisible by 400)
const year = parseInt(process.argv[4], 10) || 2024;
if (year >= 1000 && year <= 9999) {
  if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    console.log(`3. ${year} is a Leap Year`);
  } else {
    console.log(`3. ${year} is NOT a Leap Year`);
  }
} else {
  console.log(`3. ${year} is not a valid 4-digit year`);
}

// 4. Simulate a coin flip -> "Heads" or "Tails"
const flip = Math.floor(Math.random() * 2);
if (flip === 0) {
  console.log("4. Coin Flip Result: Heads");
} else {
  console.log("4. Coin Flip Result: Tails");
}
