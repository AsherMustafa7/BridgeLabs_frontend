// Repetition Practice Problems with for loop (FS_JS_PP01 - Page 19)

console.log("=== Repetition Practice Problems (for loop) ===");

// 1. CLI arg n -> table of powers of 2 that are <= 2^n
const nPow = parseInt(process.argv[2], 10) || 5;
console.log(`1. Powers of 2 up to 2^${nPow}:`);
for (let i = 0; i <= nPow; i++) {
  console.log(`   2^${i} = ${Math.pow(2, i)}`);
}

// 2. CLI arg n -> nth Harmonic Number H_n = 1/1 + 1/2 + ... + 1/n
const nHarmonic = parseInt(process.argv[3], 10) || 6;
let harmonic = 0;
for (let i = 1; i <= nHarmonic; i++) {
  harmonic += 1 / i;
}
console.log(`2. Harmonic Number H_${nHarmonic} = ${harmonic.toFixed(4)}`);

// Helper: Prime check
function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i * i <= num; i++) {
    if (num % i === 0) return false;
  }
  return true;
}

// 3. Determine if input number is Prime
const primeCandidate = parseInt(process.argv[4], 10) || 29;
console.log(`3. Is ${primeCandidate} Prime?`, isPrime(primeCandidate));

// 4. Output prime numbers in a given range [start, end]
const rangeStart = 10;
const rangeEnd = 50;
const primesInRange = [];
for (let num = rangeStart; num <= rangeEnd; num++) {
  if (isPrime(num)) primesInRange.push(num);
}
console.log(`4. Primes between ${rangeStart} and ${rangeEnd}:`, primesInRange.join(", "));

// 5. Compute Factorial of a number n!
const factNum = 5;
let factorial = 1;
for (let i = 2; i <= factNum; i++) {
  factorial *= i;
}
console.log(`5. Factorial ${factNum}! = ${factorial}`);

// 6. Compute Factors of a number N using prime factorization (traverse i*i <= N)
function primeFactors(n) {
  const factors = [];
  let num = n;
  for (let i = 2; i * i <= num; i++) {
    while (num % i === 0) {
      factors.push(i);
      num = Math.floor(num / i);
    }
  }
  if (num > 1) factors.push(num);
  return factors;
}
const factorInput = 360;
console.log(`6. Prime factors of ${factorInput}:`, primeFactors(factorInput).join(" * "));
