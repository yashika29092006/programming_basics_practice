// import { useState } from "react";
import "../App.css"

// function List(){
//     const fruits =["apple","mango","litchi"];

//     return (
//         <div>
//             <h2>Fruits Name</h2>
//             <ul>
//                 {fruits.map((e)=>(<li>{e}</li>))}
//             </ul>
//         </div>
//     )
// }

// list of keys 
function List(){
    const car =[
        {id:1,name:"BMW",price:"1000"},
        {id:2,name:"KIA",price:"2000"},
        {id:3,name:"HONDA",price:"3000"}
    ]
    return (
        <div>
            <h2>Car Model</h2>
            <ul>
                {car.map((e)=>(<li key={e.id} style={{color:e.price >1000?"lightgreen":"red"}}>The Car is {e.name} and the price is {e.price}</li>))}
            </ul>
        </div>
    )
}

export default List;