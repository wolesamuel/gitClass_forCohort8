
//classwork
function numCheck(num){
if(num == 4){
   return "CONGRATULATION YOU WON!!!" 
}else{
    return "Please, Try Again."
}
}
let number = numCheck(4)
console.log(number)


//Number 2
function scoreGrade(score){
    if (score >=70){
        return "A"
    }else if(score >=60){
        return "B"
    }
    else if(score >=50){
        return "C"
    }
    else if(score >=46){
        return "D"
    }
    else(score <46)
        return "F"
    }

let adaGrade = scoreGrade(55)
console.log(adaGrade)


//ARROW FUNCTION
const minus = (num) =>{
    return num - 50
}