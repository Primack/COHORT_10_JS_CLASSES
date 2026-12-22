//functions without parameters
function functionName (){
    let a = 10
    let b = 20
    let c = a + b
    console.log(c)

}add()

function add(){

}
//fuctions with parameters
function add2(a,b){
    let c = a + b
    console.log(c)
}
add2(8,4)
add2(7,3)

function displayName(name){
    console.log(`Hello ${name}`)
}
displayName("Wisdom")
displayName("Chisom")
displayName("Deborah")
displayName("Isaac")
displayName("Semilore")
displayName("Chidi")

/**
 * do the following
 * subtraction of two numbers (params)
 * division of two numbers (params)
 * multiplicatio of two numbers (params)
 * modulus of two numbers (params)
 */
9
function sub2(f,g){
    let h = f - g
    console.log(h)
}
sub2(4,9)
sub2(7,9)

function div2(f,g){
    let h = f / g
    console.log(h)
}
div2(4,9)
div2(7,9)

function mul2(f,g){
    let h = f * g
    console.log(h)
}
mul2(4,9)
mul2(7,9)

function mod2(f,g){
    let h = f % g
    console.log(h)
}
mod2(4,9)
mod2(7,9)


//function declearation

function greet(name){
    console.log(name)
    return(`WELCOME TO OUT SITE DEAR ${name}`)
}


//const greet = function(name){
//    return("Hi" + name)
//}


//console.log(greet("Wisdom"))
//console.log(greet("Ifeanyi"))
//console.log(greet("Tope"))

function ageChecker(age){
    if(age >= 18){
        return("You be Egbon")
    } else{
        return("You be small pikin")
    }
}

console.log(ageChecker(14))
console.log(ageChecker(16))
console.log(ageChecker(12))
console.log(ageChecker(19))
console.log(ageChecker(25))


//Regular:
function multiply(a, b) { return a * b; }

//Expression:
const multiply2 = function(a, b) { return a * b; };

//Arrow:  
const multiply3 = (a, b) => {a * b};

const oneLine = (name) => `HI!!! ${name}`
//arrow functions with one parameter
const double = num => num * 2;

console.log(multiply3(4, 5))
console.log(oneLine("Samuel"))
console.log(double(4))

const grader = (score)=>{
    if(score=>70){
        return "Grade A"
    } else if(score >= 50){
        return "Grade B"
    } else if(score >= 30){
        return "Grade C"
    } else {
        return "Grade F"
    }
}

console.log(grader(75))
console.log(grader(2))
console.log(grader(44))
console.log(grader(23))

//Scope: Global & Local Scope

//Global Scope
let schoolFees;
const payFees = ()=>{
    schoolFees = 5000
    return schoolFees
}

console.log(payFees())
console.log("This is school fees" + schoolFees)

//Local Scope
const payFees2 =()=>{
    let schoolFees2 = 5000
    return schoolFees2
}

console.log(payFees2())
//console.log("This is school fees" + schoolFees2)

function add4(j, k){
    let i = (j + k)
    console.log(i)
}
 add4 (5,6)
 add4 (3,4)

 
 
 function add2(y, z){
    let x = (y + z)
    console.log(x)
 }

 add2(5, 6)

 function sub2(b, d){
    let y = (b - d)
    console.log(y)
 }

 sub2(17,9)

 function mul2 (t, k){
    let g = (t * k)
    console.log(g)
 }

 mul2(10, 20)

 function mod2 (m, n){
    let p = (m / n)
    console.log(p)
 }

 mod2(64,8)

 function examGrade(grade){
    console.log(`Your exam grade is ${grade}`)
 }

examGrade("A")
examGrade("B")
examGrade("C")
examGrade("D")
examGrade("E")
examGrade("F")

 