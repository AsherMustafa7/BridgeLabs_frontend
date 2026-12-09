// Employee Wage Computation using Arrays & Maps (UC 6, UC 7A-7G, UC 8)
// Reference: FS_JS_DOC02_JS_Data_Structures.pdf

const IS_PART_TIME = 1;
const IS_FULL_TIME = 2;
const PART_TIME_HOURS = 4;
const FULL_TIME_HOURS = 8;
const WAGE_PER_HOUR = 20;
const MAX_HRS_IN_MONTH = 160;
const NUM_OF_WORKING_DAYS = 20;

function getWorkingHours(empCheck) {
  switch (empCheck) {
    case IS_PART_TIME:
      return PART_TIME_HOURS;
    case IS_FULL_TIME:
      return FULL_TIME_HOURS;
    default:
      return 0;
  }
}

function calcDailyWage(empHrs) {
  return empHrs * WAGE_PER_HOUR;
}

// UC 6 & UC 8: Store Daily Wage in Array and in Map
let totalEmpHrs = 0;
let totalWorkingDays = 0;
const empDailyWageArr = [];
const empDailyWageMap = new Map();

while (totalEmpHrs <= MAX_HRS_IN_MONTH && totalWorkingDays < NUM_OF_WORKING_DAYS) {
  totalWorkingDays++;
  const empCheck = Math.floor(Math.random() * 10) % 3;
  const empHrs = getWorkingHours(empCheck);
  totalEmpHrs += empHrs;
  const dailyWage = calcDailyWage(empHrs);
  empDailyWageArr.push(dailyWage);
  empDailyWageMap.set(totalWorkingDays, dailyWage);
}

const empWage = calcDailyWage(totalEmpHrs);
console.log(
  `UC6 - Total Days: ${totalWorkingDays}, Total Hrs: ${totalEmpHrs}, Emp Wage: $${empWage}`
);
console.log("UC6 - Daily Wage Array:", empDailyWageArr);

// UC 7A: Calc total wage using Array forEach and reduce
let totEmpWage = 0;
function sum(dailyWage) {
  totEmpWage += dailyWage;
}
empDailyWageArr.forEach(sum);
console.log(
  `UC7A (forEach) - Total Days: ${totalWorkingDays}, Total Hrs: ${totalEmpHrs}, Emp Wage: $${totEmpWage}`
);

function totalWages(totalWage, dailyWage) {
  return totalWage + dailyWage;
}
console.log("UC7A (reduce) - Emp Wage:", empDailyWageArr.reduce(totalWages, 0));

// UC 7B: Show the Day along with Daily Wage using Array map helper function
let dailyCntr = 0;
function mapDayWithWage(dailyWage) {
  dailyCntr++;
  return `Day ${dailyCntr} = $${dailyWage}`;
}
const mapDayWithWageArr = empDailyWageArr.map(mapDayWithWage);
console.log("UC7B - Daily Wage Map Array:", mapDayWithWageArr);

// UC 7C: Show Days when Full Time wage of 160 was earned using filter
function fulltimeWage(dailyWage) {
  return dailyWage.includes("160");
}
const fullDayWageArr = mapDayWithWageArr.filter(fulltimeWage);
console.log("UC7C - Daily Wage Filter When Fulltime Wage Earned:", fullDayWageArr);

// UC 7D: Find the first occurrence when Full Time Wage was earned using find
console.log(
  "UC7D - First time Fulltime wage was earned on:",
  mapDayWithWageArr.find(fulltimeWage) || "None"
);

// UC 7E: Check if Every Element of Full Time Wage is truly holding Full time wage
function isAllFulltimeWage(dailyWage) {
  return dailyWage.includes("160");
}
console.log(
  "UC7E - Check All Elements have Full Time Wage:",
  fullDayWageArr.every(isAllFulltimeWage)
);

// UC 7F: Check if there is any Part Time Wage
function isAnyPartTimeWage(dailyWage) {
  return dailyWage.includes("80");
}
console.log(
  "UC7F - Check If Any Part Time Wage:",
  mapDayWithWageArr.some(isAnyPartTimeWage)
);

// UC 7G: Find the number of days the Employee Worked
function totalDaysWorked(numOfDays, dailyWage) {
  if (dailyWage > 0) return numOfDays + 1;
  return numOfDays;
}
console.log(
  "UC7G - Number of Days Emp Worked:",
  empDailyWageArr.reduce(totalDaysWorked, 0)
);

// UC 8: Store Day and Daily Wage in Map and compute Total Wage using Map
console.log("UC8 - Emp Daily Wage Map:", empDailyWageMap);
console.log(
  "UC8 - Emp Wage Map Total Wage: $" +
    Array.from(empDailyWageMap.values()).reduce(totalWages, 0)
);
