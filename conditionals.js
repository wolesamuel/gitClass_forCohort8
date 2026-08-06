//if/else

    let age = 40
    if(age >= 18){
        console.log("you can vote")
    } else{
        console.log("you can not vote")
    }

    //
    let gender = "male";
    if(gender === "female"){
        console.log("you are a female, use the lady's restroom")
    }else if(gender === "non-binary"){
        console.log("use the non-binary room")
    }else if(gender === "trans"){
        console.log("use the trans room")
    }else{
        console.log("use the male restroom")
    }
        

    // //For Loop
    // for(startTransition; condition ; increment){
    //     //loop
    // }

    for(let i=0; i<10; i++){
        console.log(i)
    }

    let arrOfNames = ["james", "jane", "joe", "jim", "jess"]

    for(let names = 0; names <arrOfNames.length; names++){
        console.log("TECHCRUSH" + arrOfNames[names])
    }


    for(let X = 0; X<=36; X++){
        console.log(X)
    }


    

    for(let X = 3; X<12; X++){
        console.log(X)
    }


    //while
    let loginAttempts = 0
    while(loginAttempts < 3){
        console.log(`attempt number ${loginAttempts}`)
        loginAttempts++
    }


    let scores = [20, 12, 25, 15];
    for(let newScore = 0; newScore < scores.length; newScore++){
        console.log(scores[newScore] + 20)
    }