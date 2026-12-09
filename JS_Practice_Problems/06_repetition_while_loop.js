// Repetition Practice Problems with while loop (FS_JS_PP01 - Page 21)

console.log("=== Repetition Practice Problems (while loop) ===");

// 1. Powers of 2 up to 2^n till 256 is reached
const n = parseInt(process.argv[2], 10) || 10;
let exp = 0;
let powerVal = 1;
console.log(`1. Powers of 2 up to 2^${n} (max 256):`);
while (exp <= n && powerVal <= 256) {
  console.log(`   2^${exp} = ${powerVal}`);
  exp++;
  powerVal *= 2;
}

// 2. Find the Magic Number between 1 and 100 using binary search
const secretNumber = parseInt(process.argv[3], 10) || Math.floor(Math.random() * 100) + 1;
let low = 1;
let high = 100;
let guesses = 0;
while (low <= high) {
  const mid = Math.floor((low + high) / 2);
  guesses++;
  if (mid === secretNumber) {
    console.log(`2. Magic Number found: ${mid} in ${guesses} binary-search steps`);
    break;
  } else if (secretNumber < mid) {
    high = mid - 1;
  } else {
    low = mid + 1;
  }
}

// 3. Flip Coin problem until either Heads or Tails wins 11 times
let headsWins = 0;
let tailsWins = 0;
while (headsWins < 11 && tailsWins < 11) {
  if (Math.floor(Math.random() * 2) === 0) {
    headsWins++;
  } else {
    tailsWins++;
  }
}
const winner = headsWins === 11 ? "Heads" : "Tails";
console.log(`3. Coin Flip Race to 11 -> Winner: ${winner} (Heads: ${headsWins}, Tails: ${tailsWins})`);

// 4. Gambler starts with Rs 100, bets Re 1 until broke (Rs 0) or goal (Rs 200)
let money = 100;
let bets = 0;
let wins = 0;
while (money > 0 && money < 200) {
  bets++;
  if (Math.floor(Math.random() * 2) === 1) {
    money++;
    wins++;
  } else {
    money--;
  }
}
console.log(
  `4. Gambler Result -> Final Balance: Rs ${money} (${money === 200 ? "GOAL REACHED" : "BROKE"}) | Bets: ${bets}, Wins: ${wins}`
);
