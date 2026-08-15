//const {name: userName, role:job, salary, city }= employee

let DNA = {
    gender : "XY",
    complexion : "Dark"
}

let offSpring = {
    ...DNA,
    name: "Samuel Oyewole",
    age: 30
}
console.log(offSpring);

console.log(Object.keys(offSpring));
console.log(Object.values(offSpring));
console.log(Object.entries(offSpring));