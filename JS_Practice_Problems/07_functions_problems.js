// Functions Practice Problems (FS_JS_PP01 - Page 24)

console.log("=== Functions Practice Problems ===");

// 1. Temperature Conversion (degC <-> degF) with Freezing/Boiling bounds validation
function convertTemperature(mode, value) {
  switch (mode) {
    case "C_TO_F":
      if (value < 0 || value > 100) {
        return `Error: Celsius input (${value}°C) must be between 0°C and 100°C`;
      }
      return `${value}°C = ${((value * 9) / 5 + 32).toFixed(2)}°F`;
    case "F_TO_C":
      if (value < 32 || value > 212) {
        return `Error: Fahrenheit input (${value}°F) must be between 32°F and 212°F`;
      }
      return `${value}°F = ${(((value - 32) * 5) / 9).toFixed(2)}°C`;
    default:
      return "Invalid mode. Use 'C_TO_F' or 'F_TO_C'.";
  }
}
console.log("1a.", convertTemperature("C_TO_F", 37));
console.log("1b.", convertTemperature("F_TO_C", 98.6));

// 2. Function to check if two numbers are Palindromes of each other (or individually)
function getPalindromeNumber(num) {
  let n = Math.abs(Math.trunc(num));
  let reversed = 0;
  while (n > 0) {
    reversed = reversed * 10 + (n % 10);
    n = Math.floor(n / 10);
  }
  return num < 0 ? -reversed : reversed;
}

function arePalindromes(num1, num2) {
  return getPalindromeNumber(num1) === num2;
}
console.log("2a. Are 123 and 321 palindromes?", arePalindromes(123, 321));
console.log("2b. Are 121 and 121 palindromes?", arePalindromes(121, 121));
console.log("2c. Are 123 and 456 palindromes?", arePalindromes(123, 456));

// 3. Check if a number is Prime, get its Palindrome, and check if the Palindrome is also Prime
function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i * i <= num; i++) {
    if (num % i === 0) return false;
  }
  return true;
}

function checkPrimeAndPalindrome(num) {
  const numPrime = isPrime(num);
  const pal = getPalindromeNumber(num);
  const palPrime = isPrime(pal);
  console.log(
    `3. Number ${num}: isPrime=${numPrime} | Palindrome=${pal}: isPrime=${palPrime}`
  );
}

checkPrimeAndPalindrome(13);
checkPrimeAndPalindrome(19);
checkPrimeAndPalindrome(131);
