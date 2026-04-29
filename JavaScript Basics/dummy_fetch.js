// fetch("https://dummyjson.com/recipes")
//     .then(res => res.json())
//     .then(data => {
//         console.log(data)
//     })
//     .catch(err => {
//         console.log("Error", err)
//     });

// fetch("https://jsonplaceholder.typicode.com/users")
//     .then(res => res.json())
//     .then(data => {
//         console.log(data)
//     });


// get
async function getUser() {
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();
        console.log(data);
    }
    catch (err) {
        console.log("error",err)
    }
}
getUser();

// 