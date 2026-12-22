// start date, condition, and update

for (let i = 1; i <= 5; i++){
    console.log(i)
}

/**
 * let i = 1
 * i = 1 + 1
 * i = 2
 * i = 2 + 1
 * i = 3
 * i = 3 + 1
 * i = 4
 * i = 4 + 1
 * i = 5
 */

for (let x = 0; x <= 12; x++){
    console.log("count: " + x);
}

for (let y = 0; y <= 20; y++){
    console.log(`2 times ${y} = ${y * 2}`)
}

for (let z = 0; z <= 10; z++){
    console.log(z);
}

let arrayOfNames = ["Wisdom", "Joyce", "Emerald", "Richard", "Mary"]

console.log(arrayOfNames[0])
console.log(arrayOfNames[1])
console.log(arrayOfNames[2])
console.log(arrayOfNames[3])
console.log(arrayOfNames[4])
console.log(arrayOfNames.length)
console.log(arrayOfNames)

for (let names = 0; names <= arrayOfNames.length; names++){
    console.log(arrayOfNames[names])
}

let arrayOfItems = ["Rice", "Beans", "Garri", "Yam"]
console.log(`I need ${arrayOfItems[0]}`)
console.log(`I need ${arrayOfItems[1]}`)
console.log(`I need ${arrayOfItems[2]}`)
console.log(`I need ${arrayOfItems[3]}`)

for (let items = 0; items < arrayOfItems.length; items++){
    console.log(`I need ${arrayOfItems[items]}`)
}

//WHILE LOOPS
let attempts = 0
while (attempts < 3){
    console.log("Attempt number: " + (attempts +1));
    attempts++;
}

let num = 1
while(num <=  5){
    console.log(num)
    num++
}

let number = 10
while(number >= 0){
    console.log(number)
    number--
}

let count = 1
while(count <= 12){
    console.log(`5 x ${count} = ${5 * count}`)
    count++
}

let students = ["Wisdom", "Bankole", "Jephthah", "Grace"]

let i = 0
while(i < students.length){
    console.log(students[i])
    i++
}

//A function is a block of reusable code that carries out an action

for (let i = 1; i <= 10; i++){
    console.log(i)
}

for (let b = 0; b <= 10; b++){
    console.log("Count: "+ b)
}

for (let c = 0; c <= 20; c++){
    console.log(`2 * ${c} = ${ c * 2}`)
}

let fruits = ["Mango", "Orange", "Banana", "Pawpaw"];

console.log(`I love ${fruits[0]}`)
console.log(`I love ${fruits[1]}`)
console.log(`I love ${fruits[2]}`)
console.log(`I love ${fruits[3]}`)


/*for (let fruits = 0; fruits.length <= 3; fruits++){
    console.log(fruits.length[fruits])
}*/

fruits.forEach (function(fruits) {
    console.log("I love " + fruits);
})

fruits.forEach ((fruits) => {
    console.log("I like " + fruits)
})  


