const airtime = 2000;
const dataBundle = 500;
const callMinutes = 20;
const costPerMinute = 15;

const callCost = callMinutes * costPerMinute;
const airtimeLeft = airtime - dataBundle - callCost;

console.log(`The cost of my calls is ₦${callCost}.`);
console.log(`My remaining airtime is ₦${airtimeLeft}.`);
