// The file splits the restaurant bill between friends.
const billText = "99"
const friends = 5
const wallet = 30
const currency = " Gel"
const bill = Number(billText) // Turning text into Number
const leftover = bill % friends //// How much is the amount left, not splittable equally
const eachFriendPays = (bill - leftover) / friends // How much each friend will pay, excluding the leftover amount 

console.log(`Total Bill: ${bill + currency}`)
console.log(`Friends: ${friends}`)
console.log(`Each friend pays: ${eachFriendPays + currency}`)
console.log(`Leftover Amount: ${leftover + currency}`)

// Number of friends is EVEN or ODD
const isFriends = friends % 2 === 0;
console.log(`Friends Quantity: ${isFriends ? "Even" : "Odd"}`)

//Check with &&: Enough money is in the wallet and bill is more than 0
const canPay = wallet >= bill && bill > 0
console.log(`Can pay: ${canPay ? "Yes" : "No"}`)

// Print Number "ten"
console.log(Number("ten")) // Shows NaN = "Not a Number", Coz "ten" is string.
console.log(String("ten") ? "yes" : "No") 
