let price = 10000
let discount = 2000

storeFinalPrice = price - discount

console.log(storeFinalPrice)

let age = 30
if(age >= 18){
    console.log("You can vote")
} else{
    console.log("You are too young to vote")
}

let score = 80
if(score >= 70){
    console.log("Grade A")
} else if(score >= 60){
    console.log("Grade B")
} else if(score >= 50){
    console.log("Grade C")
} else if(score >= 40){
    console.log("Grade D")
} else{
    console.log("Grade F")
}

let paySchoolFees = false;
let writeExam = true

console.log(paySchoolFees && writeExam) // TRUE && TRUE = TRUE
console.log(paySchoolFees || writeExam) // TRUE || TRUE = TRUE
console.log(!paySchoolFees) // TRUE = FALSE
console.log(!writeExam) // TRUE = FALSE

// Hour
// If hour is between 6:00AM and 12:00PM: Good morning
// If hour is between 12:00PM and 6:00PM: Good afternoon
// Otherwise: Good evening

let hour = 11

if(hour >= 6 && hour <= 12){
    console.log("Good morning")
} else if(hour >= 12 &&  hour <= 6){
    console.log("Good afternoon")
} else{
    console.log("Good evening")
}

let userAge = 18
let votersCard = false;

if(userAge >= 18){
    console.log("You are eligible to vote")
    
if(votersCard){
    console.log("You have a voters card")
} else{
    console.log("You do not have a voters card")
}

} else {
    console.log("You need to be above 18+ to vote")
}

