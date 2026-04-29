// variable declaration 

// global access
var a = 10

// limited access => use only inside a block of code
let b = 10

// change does'nt happened 
const c = 10

// c = 20

console.log(a,b,c)

// conditional statement
// var n = 20
// if (n < 0){
//     print("Invalid");
// }
// elif (n > 0 and n < 18){
//     print("Eligible");
// }
// elif n > 18:
//     print("Not eligible")

// function add(a) {
//     return function(b) {
//         return a + b;
//     }
// }

// const addTwo = add(5);  // First function call with 5
// console.log(addTwo(4));

function add(a) {
    return function(b){
        return a + b
    }
}
let two = add(5) ;
console.log(two(5))
