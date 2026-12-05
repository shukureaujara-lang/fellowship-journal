const ricePrice = 85000;
const discountRate = 10 / 100;
const vatRate = 7.5 / 100;

const discount = ricePrice * discountRate;
const discountedPrice = ricePrice - discount;
const vat = discountedPrice * vatRate;
const finalPrice = discountedPrice + vat;

console.log(`The original price of the rice is ₦${ricePrice}.`);
console.log(`The discount is ₦${discount}.`);
console.log(`The price after discount is ₦${discountedPrice}.`);
console.log(`The VAT amount is ₦${vat}.`);
console.log(`The final price of the rice is ₦${finalPrice}.`);
