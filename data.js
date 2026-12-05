
const dataBalance = 500;

if (dataBalance < 100) {
    console.log(`Low data: recharge now. Your balance is ${dataBalance} MB.`);
} else if (dataBalance < 1000) {
    console.log(`You have some data. Your balance is ${dataBalance} MB.`);
} else {
    console.log(`You are loaded. Your balance is ${dataBalance} MB.`);
}
