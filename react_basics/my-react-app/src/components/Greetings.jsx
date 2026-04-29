import { useState } from "react";
import '../App.css'

// components

// function Greetings(){
//     return <h2>Hello!!</h2>
// }
// export default Greetings;

// props
function Greetings(pro){
    const{name,age}=pro
    return <h1>Name {name} <br></br>Age {age}</h1>
}
export default Greetings;