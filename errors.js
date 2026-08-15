try{
    let result= 10/2;
    console.log(result);
    console.log("This line will NOT run");
}catch(err){
    console.log("An error occurred:" + err.message + "" + err.name);
}


function loadUserData(userId){
    console.log("Starting to load data...");

try {
    if (userId <=0){
        throw new Error("User ID must be greater than 0");
    }
    console.log("Data loaded for user:" + userId);
} catch (error) {
    console.log("Failed: " + error.message);
}finally{
    console.log("Loading complete. Closing connection.");
}
}


loadUserData

