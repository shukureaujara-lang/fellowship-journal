const distance = 8;
const isStudent = true;
const hour = 8;

let fare;

if (distance < 10) {
    fare = 500;
} else {
    fare = 800;
}

if (isStudent) {
    fare = fare * 0.8;
}

// Rush-hour charge is added after the student discount.
if ((hour >= 7 && hour <= 9) || (hour >= 16 && hour <= 19)) {
    fare = fare + 100;
}

console.log(`Travel distance is ${distance} km.`);
console.log(`Student status: ${isStudent}.`);
console.log(`Travel hour: ${hour}.`);
console.log(`Your total BRT fare is ₦${fare}.`);
