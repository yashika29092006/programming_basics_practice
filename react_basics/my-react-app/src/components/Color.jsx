import { useState } from "react";
import "../App.css"

function Color(){
    const isOnline = true;
    // const isOnline = false;

    return(
        <div>
            <h1 style={{color:isOnline?"green":"red"}}>Yashika</h1>
        </div>
    )
}


// function Color(){
//     const[score,setscore]=useState(10);
//     return(
//         <div>
//             <h1 style={{color:score>40?"green":"red"}}>score : {score}</h1>
//             <button onClick={(e)=>setscore(score+10)}>Increase</button>
//             <button onClick={(e)=>setscore(score-10)}>Decrease</button>
//         </div>
//     )
// }

// function Color(){
//     const isOnline = true;
//     return(
//         <div>
//             <h2 className={isOnline?"success":"fail"}>External Css</h2>
//         </div>
//     )
// }
export default Color