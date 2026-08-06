//higher order ARRAY method
//map, filter, reduce, forEach, find, findIndex, some, every

//map
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

const doubleNumbers = numbers.map((num) =>num * 2)
console.log(doubleNumbers)


//2.example
const marketList = ["rice", "beans", "garri", "yam", "plantain"]
const addedPrefix = marketList.map((item) => "I will buy: " + item)
console.log(addedPrefix)


//filter method
const evenNumbers = numbers.filter((num) => num % 2 === 0)
console.log(evenNumbers)


//example2
const complexion= ["dark" , "fair" , "medium" , "dark" , "fair"]
const darkComplexion = complexion.filter((item) => item === "dark")
console.log(darkComplexion)

// find method
const findFirstDark = complexion.find((item) => item=== "dark")
console.log(darkComplexion)

//find Index Of
const findIndexOfDark = complexion.findIndex((item) => item === "dark")
console.log(findIndexOfDark)

//Reduce MEthod
const nums = [700, 300, 500, 1000, 2000]
const sum = numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 0)
console.log(sum)

const score = [700, 300, 500, 1000, 2000]
const multiply = numbers.reduce((accumulator, currentValue) => accumulator * currentValue, 1)
console.log(multiply)