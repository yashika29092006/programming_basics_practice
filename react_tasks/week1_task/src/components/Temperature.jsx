import {useState} from 'react';
import React from 'react';
import "../Temperature.css"

function Temperature(){
    const [text, settext] = useState("a");
    return(
        <div className='container'>
            <h3>Select Your Range of Temperature</h3>
            <input type='number' value={text} placeholder="Enter Temperature" onChange={(e)=>settext(e.target.value)}></input><br></br><br></br>
            <div className='value'> <p className='temp'>Current Temperature is {text} C</p>
            <div className='btn'>
            <button className='increment' onClick={()=>settext(text+1)}>Inc</button><br></br>
                    <button className='decrement' onClick={() => settext(text - 1)}  >Dec</button></div></div><br></br>
            
        </div>
    )
}
export default Temperature;