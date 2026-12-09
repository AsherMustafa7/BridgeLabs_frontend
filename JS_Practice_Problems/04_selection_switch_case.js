// Selection Practice Problems with switch/case (FS_JS_PP01 - Page 17)

console.log("=== Selection Practice Problems (switch/case) ===");

// 1. Read a single digit number and write the number in word using case
function digitToWordSwitch(digit) {
  switch (digit) {
    case 0: return "Zero";
    case 1: return "One";
    case 2: return "Two";
    case 3: return "Three";
    case 4: return "Four";
    case 5: return "Five";
    case 6: return "Six";
    case 7: return "Seven";
    case 8: return "Eight";
    case 9: return "Nine";
    default: return "Invalid single digit";
  }
}
console.log("1. Digit 5 ->", digitToWordSwitch(5));

// 2. Read a Number and Display the week day using case
function weekdaySwitch(dayNum) {
  switch (dayNum) {
    case 1: return "Sunday";
    case 2: return "Monday";
    case 3: return "Tuesday";
    case 4: return "Wednesday";
    case 5: return "Thursday";
    case 6: return "Friday";
    case 7: return "Saturday";
    default: return "Invalid weekday";
  }
}
console.log("2. Day 6 ->", weekdaySwitch(6));

// 3. Read a Number 1, 10, 100, 1000, etc. and display place value using case
function placeValueSwitch(num) {
  switch (num) {
    case 1: return "Unit";
    case 10: return "Ten";
    case 100: return "Hundred";
    case 1000: return "Thousand";
    case 10000: return "Ten Thousand";
    default: return "Unsupported number";
  }
}
console.log("3. Place value 100 ->", placeValueSwitch(100));

// 4. Unit Conversion of different Length units
// 1: Feet to Inch | 2: Feet to Meter | 3: Inch to Feet | 4: Meter to Feet
function convertLength(option, value) {
  switch (option) {
    case 1:
      return `${value} ft = ${(value * 12).toFixed(2)} in`;
    case 2:
      return `${value} ft = ${(value * 0.3048).toFixed(4)} m`;
    case 3:
      return `${value} in = ${(value / 12).toFixed(4)} ft`;
    case 4:
      return `${value} m = ${(value / 0.3048).toFixed(4)} ft`;
    default:
      return "Invalid conversion option (1-4)";
  }
}

console.log("4. Unit Conversions:");
console.log("   Option 1 (Feet to Inch):", convertLength(1, 5));
console.log("   Option 2 (Feet to Meter):", convertLength(2, 10));
console.log("   Option 3 (Inch to Feet):", convertLength(3, 42));
console.log("   Option 4 (Meter to Feet):", convertLength(4, 3));
