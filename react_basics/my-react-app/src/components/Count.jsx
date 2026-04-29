import { useState } from "react";
import "../App.css"

function Count(){
    const[count,setcount] = useState(0);
    return(
        <div>
            <h2>{count}</h2>
            <button onClick={()=>setcount(count+1)}>Increase</button>
            <button onClick={()=>setcount(count-1)}>Decrease</button>
        </div>
    )
}
export default Count;

// other method 

// function Count(){
//     const[count,setcount] = useState(0);

//     function addOne(){
//         setcount(()=>{
//             return x +1
//         });
//     }
//     return(
//     <div>
//         {count}
//     </div>
//     <button onClick={()=> addOne()}>+</button>

// )
// }

