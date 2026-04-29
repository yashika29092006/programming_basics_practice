import {useState} from 'react';
import "../App.css"

function Wordcounter(){
  const[text,settext]=useState("")
  const word=text.trim().split(" ").filter(Boolean).length;

  return (
    <div>
    <textarea value={text} placeholder='write something you want ....' onChange={(e)=>settext(e.target.value)}/>
      <p>Word Count : {word}</p>
    </div>
  )
}

export default Wordcounter;