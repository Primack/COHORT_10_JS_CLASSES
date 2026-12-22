

let age = 20;
if (age > 18) {
    console.log("You are an adult.");
} else {
    console.log("You are minor.");
}

let score = 85
if (score >= 70){
    console.log("You passed the exam.")
} else {
    console.log("You failed the exam.")
}

if(score >= 70){
    console.log("Grade A")
} else if (score >= 60){
    console.log("Grade B")
} else if (score >= 50){
    console.log("Grade C")
} else{
    console.log("Grade F")
}


if(score >= 55){
    console.log("Grade A")
} else if (score >= 60 && score < 70){ //60-69
    console.log("Grade B")
} else if (score >= 50 && score < 60){ //50-59
    console.log("Grade C")
} else{
    console.log("Grade F")
}


let signUpName = "Wisdom"
let signUpPassword = "6565656"

if(signUpName === "Wisdom" && signUpPassword === "656565"){
    console.log(`Welcome ${signUpName}`)
} else {
    console.log("Invalid credentials")
}

let userName = "Wisdom"
let loginPassword = "7676788"

if(userName !== "Wisdom" || loginPassword !== "7676788"){
    console.log("Invalid loginPassword or userName")
} else {
    console.log("Invalid credentials")
}

let votersCard = true;
let citizen = false;

if(votersCard && citizen){
    console.log("You are eligible to vote")
} else if(!votersCard){
    console.log("Get a votersCard");
} else if(!citizen){
    console.log("Get the right citizenship")
} else {
    console.log("You are not eligible to vote")
}


/*
Write a condition that prints "you are male" if the gender is male
print "you are female" if the gender is female
print "you are trans" if the gender is otherwise
 */

let gender = "male"
if (gender === "male"){
    console.log("you are male")
} else if (gender === "female"){
    console.log("gender is female")
}else {
    console.log("you are trans")
}






for (let i = 1; i <= 5; i++){
    console.log("count: " + i)
}




let sgnUpName = "Wisdom"
let sgnUpPassword = "2456789"

if(sgnUpName === "Wisdom" && sgnUpPassword === "2456789"){
    console.log(`Welcome ${sgnUpName}`)
} else if(sgnUpName === "Wisdom" && sgnUpPassword !== "2456789"){
    console.log("Invalid password")
} else if(sgnUpName !== "Wisdom" && sgnUpPassword === "2456789"){
    console.log("Invalid username")
} else{
    console.log("Invalid credentials") 
}  
    

let vCard = false
let citzn = true

if(vCard && citzn){
    console.log("You are eligible to vote")
} else if(!vCard){
    console.log("Get voters card")
} else if(!citzn){
    console.log("Get right citizenship")
} else{
    console.log("You are not eligible to vote")
}


let gnder = "male"
if(gnder === "Male"){
    console.log("You are a male")
} else if(gnder === "Female"){
    console.log("You are a female")
} else{
    console.log("You are trans")
}
