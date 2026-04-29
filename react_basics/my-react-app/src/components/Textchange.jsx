import { useState } from "react";
import "../App.css"

function Textchange(){
    const[text,settext]=useState("");
    const[age,setage]=useState("");
    return(
        <div>
            <input value={text} placeholder="Just type" onChange={(e)=>settext(e.target.value)}></input><br></br><br></br>
            {/* <p>You Typed : {text}</p><br></br> */}
            <input value={age} placeholder="enter your age" onChange={(e)=>setage(e.target.value)} maxLength={2} ></input>
            <p>Name: {text} Age:{age}</p>
        </div>
    )
}
export default Textchange;