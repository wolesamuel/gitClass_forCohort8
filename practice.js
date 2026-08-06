//SECTION A(I)
let name = "Samuel Oyewole";
let age = 30;
let isStudent = true;

console.log(name, age, isStudent);
console.log(typeof(name))
console.log(typeof(age))
console.log(typeof(isStudent))

//(II)
let shoppingList = ["Basmatic Rice", "Tomato Paste", "Ketch up", "Jersey", "Laptop"];
console.log(shoppingList);
console.log(typeof(shoppingList))
//NOTICE: After console.log the type of shopping list to get the kind of data it is, the result/output is "Object".


//SECTION B(III)
let num1 = 20;
let num2 = 15;

console.log(num1 + num2);
console.log(num1 - num2);
console.log(num1 * num2);
console.log(num1 / num2);

//(IV)
console.log(17 % 5);

//(V)
let price = 1500;
let discount = 200;

console.log(price - discount);


//SECTION C(VI)
let a = 10;
let b = "10";

console.log(a == b)
console.log(a === b)
/**NOTE: The first operator output true, because, the operator "==" check for only the value of the two only, 
 * which is 5, while the second comparison operator check for strict eqaulity between the two given data, 
 * by using both the type and the value. The second return false because the value is equal but the data type is different, 
 * "a" is integer(number), "b" is in string form.*/

//(VII)
const score = 75;
console.log(score >= 50);


//SECTION D (VIII)
let hasTicket = true;
let hasID = false;
console.log(hasTicket && hasID);

//(IX)
console.log(hasTicket || hasID);


//SECTION E (X)
const password = "1234";
const correctPassword = "1234";

console.log(password === correctPassword);

//(XI)
const budget = 5000;
const itemPrice = 1200;

console.log(budget && itemPrice);
console.log(budget > 0);

//Assignment Operators
let t = 30;
console.log(t += 5);
console.log(t -= 10);
console.log(t *= 2);
console.log(t /= 2);
console.log(t %= 2);