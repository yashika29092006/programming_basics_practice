let greet = () => {
    console.log("hello")
};
greet();

let yash = (a, b) => {
    return a * b
};
console.log(yash(11, 6))

let foo = (a, b) => {
    return c = a + b
};
console.log(foo("yash", "ika"))

let my_array = (a) => {
    c = []
    c.push(a)
    // c.push(b)
    return c
};
console.log(my_array("Yashika"))

let eligible = (a) => {
    if (a > 18) {
        console.log("Eligible");
    }
    else if (a < 18) {
    console.log("Not");

};
};
eligible(17)

// let call = () =>{
//     console.log("Finished")
// }
// let adding = (a,b,call_back) => {
//     let result = a + b;
//     call_back();
//     return 
// }


// call back method 1
let marks = [90,100,70,50,40]
if (marks > 60){
        console.log("pass")
    }
    else {
        console.log("fail")
    }
marks.forEach((marks) => {
    if (marks > 60){
        console.log("Pass")
    }
    else {
        console.log("fail")
    }
})

// method 2
// let marks = [90,100,70,50,40]
// marks.forEach((marks) => {
//     if (marks > 60){
//         console.log("pass")
//     }
//     else {
//         console.log("fail")
//     }
// })

// callback
// const fetchData  = (func_param) => {
//     setTimeout( () => {
//         console.log("Data fetched")},
//         1000);
//         func_param();
//     };
// const displayData = () => {
//     console.log("Data display");
// }
// fetchData(displayData);

// using foreach
let a = [1,2,3,4,5,6,7,8,9]
a.forEach((a)=>{
    console.log(a)
})

//  print only odd num using filter
let b = [10,2,3,7,8,55,88,16,33,11]
let odd_num = b.filter(b => b % 2 != 0);
console.log(odd_num);

// print double the number by using map
let d = [1,2,3,4,5,6,7]
let double = d.map(d => d * 2);
console.log(double);

// print reverse the order with reverse
let e = [1,2,3,4,5,6,7]
let rev = e.reverse();
console.log(rev)

let square = e.map(e => e ** 2);
console.log(square)

fetch('https://my-json-server.typicode.com/typicode/demo/posts/')
  .then(res => res.json())  // Convert response to JSON
  .then(data => console.log(data[0].title))    // Work with the JSON data
  .catch(error => console.error('Executing catch Error:', error));