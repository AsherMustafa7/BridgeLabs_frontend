// Selection Practice Problems with if, else if and else (FS_JS_PP01 - Page 15)

console.log("=== Selection Practice Problems (if, else if, else) ===");

// 1. Read a single digit number and write the number in word
function digitToWord(digit) {
  if (digit === 0) return "Zero";
  else if (digit === 1) return "One";
  else if (digit === 2) return "Two";
  else if (digit === 3) return "Three";
  else if (digit === 4) return "Four";
  else if (digit === 5) return "Five";
  else if (digit === 6) return "Six";
  else if (digit === 7) return "Seven";
  else if (digit === 8) return "Eight";
  else if (digit === 9) return "Nine";
  else return "Invalid single digit";
}
const inputDigit = process.argv[2] !== undefined ? parseInt(process.argv[2], 10) : 7;
console.log(`1. Digit ${inputDigit} in words:`, digitToWord(inputDigit));

// 2. Read a Number (1-7) and Display the week day
function numberToWeekday(dayNum) {
  if (dayNum === 1) return "Sunday";
  else if (dayNum === 2) return "Monday";
  else if (dayNum === 3) return "Tuesday";
  else if (dayNum === 4) return "Wednesday";
  else if (dayNum === 5) return "Thursday";
  else if (dayNum === 6) return "Friday";
  else if (dayNum === 7) return "Saturday";
  else return "Invalid weekday number (use 1-7)";
}
const inputDay = process.argv[3] !== undefined ? parseInt(process.argv[3], 10) : 4;
console.log(`2. Day ${inputDay} is:`, numberToWeekday(inputDay));

// 3. Read a Number 1, 10, 100, 1000, etc. and display unit, ten, hundred, ...
function numberToPlaceValue(num) {
  if (num === 1) return "Unit";
  else if (num === 10) return "Ten";
  else if (num === 100) return "Hundred";
  else if (num === 1000) return "Thousand";
  else if (num === 10000) return "Ten Thousand";
  else if (num === 100000) return "Lakh / Hundred Thousand";
  else return "Unsupported place value";
}
const inputPlace = process.argv[4] !== undefined ? parseInt(process.argv[4], 10) : 1000;
console.log(`3. Place value of ${inputPlace}:`, numberToPlaceValue(inputPlace));

// 4. Enter 3 numbers (a, b, c) -> compute arithmetic operations & find max and min
const a = 10;
const b = 5;
const c = 3;
const op1 = a + b * c;
const op2 = (a % b) + c;
const op3 = c + a / b;
const op4 = a * b + c;
const results = [op1, op2, op3, op4];
const maxRes = Math.max(...results);
const minRes = Math.min(...results);
console.log(`4. Arithmetic ops for a=${a}, b=${b}, c=${c}:`);
console.log(`   a + b * c = ${op1}`);
console.log(`   a % b + c = ${op2}`);
console.log(`   c + a / b = ${op3}`);
console.log(`   a * b + c = ${op4}`);
console.log(`   Max = ${maxRes}, Min = ${minRes}`);
