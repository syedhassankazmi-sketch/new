//'use strict';
//const email = "hammad@gmail.com"
//const Email = "example"
//  email = "example@gmail.com"
//console.log(Email);
//const name = "Ali";
//const age = "22";
//console.log(name + " " + age)

//js-variables-lecture-2

let name = "Ali";
name[1] = "b"
let age = 21;
                //1 0
let isOnline = true;

// console.log(name);


let city;
// console.log(city);


let candidate = {
    name: "Moid",
    age:22,
    Address: "example"    
}

// console.log(candidate.Address);



// let cup1 = "empty";
// let cup2 = cup1;
// cup2="coffe";
// console.log(cup1)


// let cup1 = { drink: "empty" };
// let cup2 = cup1;    
// cup2.drink = "coffee";

// console.log(cup1);
// console.log(cup2);


let email = "hammad"
let convertedEmail = Number(email)
console.log(typeof convertedEmail);

//js-data-types-lecture-3



const a = 6;
const b = 2;

// console.log(a ** b);


let x = 5;
x *= 2;

// console.log(x)


let num1 = 20;
let num2 = "20";

// console.log(num1 == num2)
// console.log(num1 != num2)
//  console.log(num1 < num2)

// console.log( num1 <= num2)


// console.log(num1 == num2);
// console.log(num1 === num2);

// let hammad = 25;
// let isStudent = false;
// let isAdult = hammad > 18;
// let isTrue = isAdult || isStudent;
// console.log(!isTrue);


let counter = 0;
counter++ // counter = 0 + 1 = 1
counter++ // counter= 1 + 1 
counter-- //counter= 2 - 1 
++counter //1 + 1 = counter
--counter // 2 - 1 = counter
// console.log(counter)


let isStudent = false;
let ciscoCertificate = isStudent ? "enrolled" : "Not Allow";
console.log(ciscoCertificate)
