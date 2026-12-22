let students = ["Mmeso", "Bayo", "Ebube", "Joyce", "Emerald"];

console.log(students[0]); //Mmeso (first item)
console.log(students[2]); //Ebube (third item)
console.log(students[4]); //Emerald (last item)

// Length: How many items are in the array
console.log(students.length); //5

// Last item using length
console.log(students[students.length - 1]); //Emerald
console.log(students[4])

//array methods
//array methods are inbuilt functions that are used to manipulate arrays (datatypes)
//push() - adds an item to the end of an array
students.push("Femi");
console.log(students);

//pop() - removes the last item from an array
students.pop();
console.log(students);

//shift() - removes the first item from an array
students.shift()

//Unshift - adds an item to the beginning of the array
students.unshift("Ola")


let foods = ["Rice", "Beans", "Garri", "Plantain", "Yam", "Indomie", "Spaghetti", "Porridge", "Macaroni", "Amala", "Ewedu", "Moi moi", "Eba", "Fish", "Egg"]
console.log(foods[0])
console.log(foods[1])
console.log(foods[2])
console.log(foods[3])
console.log(foods[4])
console.log(foods[5])
console.log(foods[6])
console.log(foods[7])
console.log(foods[8])
console.log(foods[9])
console.log(foods[10])
console.log(foods[11])
console.log(foods[12])
console.log(foods[13])
console.log(foods[14])

for (let foods = 0; foods <= foods.length; foods++){
    console.log(foods.length[foods])
}

console.log(foods[foods.length - 3])

foods.push("Oha")
console.log(foods)

foods.pop()
console.log(foods)

console.log(`I want to eat ${foods[5]}`)

let arrayOfItems = ["Biro", "Pencil", "Marker", "Eraser", "Sharpener", "Ruler"]

for (let Items = 0; Items <= arrayOfItems.length; Items++){
    console.log(`I need a ${arrayOfItems[Items]}`)
}

console.log(`I need an ${arrayOfItems[3]}`)

console.log(arrayOfItems[arrayOfItems.length - 3])

arrayOfItems.push("Crayon")
console.log(arrayOfItems)

arrayOfItems.pop()
console.log(arrayOfItems)