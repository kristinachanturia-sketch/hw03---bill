// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;
const bill = Number(billText)
const leftover = bill % friends
const friendsParity = friends % 2 === 0
const payBill = bill < wallet * 4 && bill>0
// const Ten = Number("ten")
console.log(bill);
console.log(leftover);
console.log(friendsParity);
console.log(payBill);
console.log(Ten);
