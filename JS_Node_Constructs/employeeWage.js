// Employee Wage Computation Problem (UC 1 to UC 5)
// Reference: FS_JS_DOC01_Programming_Constructs_with_NodeJS.pdf

const IS_ABSENT = 0;
const IS_PART_TIME = 1;
const IS_FULL_TIME = 2;
const PART_TIME_HOURS = 4;
const FULL_TIME_HOURS = 8;
const WAGE_PER_HOUR = 20;
const NUM_OF_WORKING_DAYS = 20;
const MAX_HRS_IN_MONTH = 160;

// UC 1: Check Employee is Present or Absent
{
  const empCheck = Math.floor(Math.random() * 10) % 2;
  if (empCheck === IS_ABSENT) {
    console.log("UC1 - Employee is ABSENT");
  } else {
    console.log("UC1 - Employee is PRESENT");
  }
}

// UC 2: Calculate Daily Employee Wage based on Part Time or Full Time Work
{
  let empHrs = 0;
  const empCheck = Math.floor(Math.random() * 10) % 3;
  switch (empCheck) {
    case IS_PART_TIME:
      empHrs = PART_TIME_HOURS;
      break;
    case IS_FULL_TIME:
      empHrs = FULL_TIME_HOURS;
      break;
    default:
      empHrs = 0;
  }
  const empWage = empHrs * WAGE_PER_HOUR;
  console.log(`UC2 - Emp Hrs: ${empHrs}, Daily Emp Wage: $${empWage}`);
}

// UC 3: Refactor to write a Function to get Work Hours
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

{
  const empCheck = Math.floor(Math.random() * 10) % 3;
  const empHrs = getWorkingHours(empCheck);
  const empWage = empHrs * WAGE_PER_HOUR;
  console.log(`UC3 - Emp Hrs: ${empHrs}, Daily Emp Wage: $${empWage}`);
}

// UC 4: Calculate Wages for a Month assuming 20 Working Days in a Month
{
  let totalEmpHrs = 0;
  for (let day = 0; day < NUM_OF_WORKING_DAYS; day++) {
    const empCheck = Math.floor(Math.random() * 10) % 3;
    totalEmpHrs += getWorkingHours(empCheck);
  }
  const empWage = totalEmpHrs * WAGE_PER_HOUR;
  console.log(`UC4 - Total Hrs (20 days): ${totalEmpHrs}, Monthly Emp Wage: $${empWage}`);
}

// UC 5: Calculate Wages till total working hours of 160 or max days of 20 is reached
{
  let totalEmpHrs = 0;
  let totalWorkingDays = 0;
  while (totalEmpHrs <= MAX_HRS_IN_MONTH && totalWorkingDays < NUM_OF_WORKING_DAYS) {
    totalWorkingDays++;
    const empCheck = Math.floor(Math.random() * 10) % 3;
    totalEmpHrs += getWorkingHours(empCheck);
  }
  const empWage = totalEmpHrs * WAGE_PER_HOUR;
  console.log(
    `UC5 - Total Days: ${totalWorkingDays}, Total Hrs: ${totalEmpHrs}, Total Emp Wage: $${empWage}`
  );
}
