const orderAmount = 5000;
const distance = 10;
const deliveryCharge = 1500;

let deliveryFee;

if (orderAmount >= 20000 || distance < 3) {
    deliveryFee = 0;
} else {
    deliveryFee = deliveryCharge;
}

console.log(`The order amount is ₦${orderAmount}.`);
console.log(`The delivery distance is ${distance} km.`);
console.log(`The delivery fee is ₦${deliveryFee}.`);
