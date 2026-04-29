import { useEffect } from "react";
import { useState } from "react";
import "../App.css"

// function Effect(){
//     useEffect(() =>{
//         console.log("yashika")
//     }
// ,[])};


// function Effect(){
//     useEffect(()=>{
//         document.title = "Title Changed";
//     },[])
// };

// counter watch
// function Effect(){
//     const[count,setcount] = useState(0);
//     useEffect(()=>
//         return (

//         )
//     ),[count]
// }


// function Effect(){
//     const[count,setcount] = useState(0);
//     const[message,setmessage] = useState("");
//     useEffect(()=>{
//         setmessage("count change")
//         const timer=setTimeout(()=>setmessage(""),1000);
//         return ()=>clearTimeout(timer)
//     },[count])
//     return(
//         <div>
//             <h2>{count}</h2>
//             <p>{message}</p>
//             <button onClick={()=>setcount(count+1)}>Increase</button>
//             <button onClick={()=>setcount(count-1)}>Decrease</button>
//         </div>
//     )
// }

function Effect(){
    const timer = setInterval(()=>{
        console.log("Running");
    },1000);
    return ()=> clearInterval(timer)
}
export default Effect;