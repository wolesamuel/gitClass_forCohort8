//declare
/**function functionName (parameters){
    //code to run
}*/

//functions without parameters
function greetings(){
    console.log("HELLO WORLD")
}

greetings()

//functions with parameters
function Welcome(name){
    console.log(`Welcome to Class MR/MISS/MRS ${name}`)
}
Welcome("James")
Welcome("Emma")
Welcome("Samuel")

//add
function add (){
    let x =4;
    let y =6;
    return x + y
}
console.log(add())

function addition (x, y){
    return x + y
}
console.log(addition(9, 10))


function ageCheck(age){
    return age >=18
}

let estherAge = ageCheck(30)
console.log(estherAge)
return(ageCheck)

//Another example
function ageCheck(age){
if(age<=18){
    return "Please GET OUT ... YOU ARE UNDERAGED"
}else{
    return "Buy One BOttle for me Alaye!!!"
}
}

let adaAge = ageCheck(30)
console.log(adaAge)
return(ageCheck)


//Global Scope
let score;
function gradingSystem(){
    if (score >=50){
        return "PASSED!"
    }else{
        return "FAILED!"
    }
}

////Local Scope
function deliveryFee(){
    let fee= 5000
    return fee
}