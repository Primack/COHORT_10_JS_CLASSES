let userAge = 25
let ticketCost = 1000;
if (userAge < 12){
   console.log(`Your movie ticket costs ₦${ticketCost}`) 
} else if (userAge >= 12 && userAge <=17){
    console.log(`Your movie ticket costs ₦${ticketCost + 500}`)
} else {
    console.log(`Your movie ticket costs ₦${ticketCost + 1500}`)
}


let temperature = 50;
if (temperature < 20){
    console.log("It's cold")
} else if(temperature >= 20 && temperature <= 30){
    console.log("The weather is warm")
} else{
    console.log("It's hot")
}

let orderAmount = 30000
if (orderAmount >= 50000){
    console.log("Free delivery")
} else if (orderAmount >= 20000 && orderAmount <= 49999){
    console.log("₦1000 delivery fee")
} else{
    console.log("₦2000 delivery fee")
}


let employeeSalary = 100000
let YearsOfService = 7
let bonus = undefined

if (YearsOfService >= 10){
    bonus = 20
    console.log(employeeSalary * bonus / 100) 
} else if (YearsOfService >= 5 && YearsOfService <=9){
    bonus = 10
    console.log(employeeSalary * bonus / 100) 
} else{
    console.log("No bonus")
}


let waterLevel = 40
if(waterLevel >= 0 && waterLevel <= 20){
    console.log("Water level is low")
} else if (waterLevel >= 21 && waterLevel <= 70){
    console.log("Water level is moderate")
} else if (waterLevel >= 71 && waterLevel <= 100){
    console.log("Water tank is almost full")
}