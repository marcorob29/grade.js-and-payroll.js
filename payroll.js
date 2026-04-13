const readlineSync = require("readline-sync");

let employees = [];
let highestPaidEmployee = null;

for (let i = 1; i <= 3; i++) {
    console.log(`\nEmployee #${i}`);

    let name = readlineSync.question("Enter employee name: ");

    let wage;
    do {
        wage = Number(readlineSync.question("Enter hourly wage: "));
        if (wage <= 0 || isNaN(wage)) {
            console.log("Invalid input. Wage must be a positive number.");
        }
    } while (wage <= 0 || isNaN(wage));

    let hours;
    do {
        hours = Number(readlineSync.question("Enter hours worked: "));
        if (hours < 0 || hours > 80 || isNaN(hours)) {
            console.log("Invalid input. Hours must be between 0 and 80.");
        }
    } while (hours < 0 || hours > 80 || isNaN(hours));

    let regularHours = Math.min(hours, 40);
    let overtimeHours = Math.max(hours - 40, 0);

    let regularPay = regularHours * wage;
    let overtimePay = overtimeHours * wage * 1.5;
    let totalPay = regularPay + overtimePay;

    let employee = {
        name: name,
        totalHours: hours,
        regularPay: regularPay,
        overtimePay: overtimePay,
        totalPay: totalPay
    };

    employees.push(employee);

    if (highestPaidEmployee === null || employee.totalPay > highestPaidEmployee.totalPay) {
        highestPaidEmployee = employee;
    }
}

console.log("\n=== Payroll Report ===");
for (let employee of employees) {
    console.log(`\nName: ${employee.name}`);
    console.log(`Total Hours: ${employee.totalHours}`);
    console.log(`Regular Pay: $${employee.regularPay.toFixed(2)}`);
    console.log(`Overtime Pay: $${employee.overtimePay.toFixed(2)}`);
    console.log(`Total Pay: $${employee.totalPay.toFixed(2)}`);
}

console.log("\n=== Highest-Paid Employee ===");
console.log(`${highestPaidEmployee.name} with $${highestPaidEmployee.totalPay.toFixed(2)}`);
