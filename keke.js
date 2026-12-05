const costPerRide = 200;
const ridesPerDay = 2;
const daysPerWeek = 5;
const weeksPerMonth = 4;

const weeklyCost = costPerRide * ridesPerDay * daysPerWeek;
const monthlyCost = weeklyCost * weeksPerMonth;

console.log(`My weekly keke transport cost is ₦${weeklyCost}.`);
console.log(`My four-week monthly keke transport cost is ₦${monthlyCost}.`);
