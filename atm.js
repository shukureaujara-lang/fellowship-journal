const pinCorrect = true;
const balance = 50000;
const amountToWithdraw = 10000;

if (!pinCorrect) {
    console.log(`Wrong PIN.`);
} else if (amountToWithdraw % 1000 !== 0) {
    console.log(`Amount must be a multiple of ₦1,000.`);
} else if (amountToWithdraw > 20000) {
    console.log(`Daily limit is ₦20,000.`);
} else if (amountToWithdraw > balance) {
    console.log(`Insufficient funds.`);
} else {
    console.log(`Take your cash: ₦${amountToWithdraw}.`);
}
