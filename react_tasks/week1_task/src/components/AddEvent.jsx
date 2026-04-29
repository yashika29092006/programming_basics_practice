// import { useState } from "react";
// function AddEvent() {
//     const [add, setAdd] = useState([])
//     const [num, setNum] = useState("")

//     const handleAdd = () =>{
//         const val = Number(num);

//         if (num === "" || val < 0 || val > 50) {
//           alert(" error ");
//           return;
//         }
//         setNum([...num, val])
//         setAdd("");
    

//     }

//     return (
//         <div className="container">
//             <div>
//                 <input type="text" placeholder="Enter number btw 0 to 50" value={num} onChange={(e)=> setNum(e.target.value)}></input>
//                 <button onClick={handleAdd} >Add</button>
//             </div>
//             <div>
//                 <input type='text'></input>
//             </div>
//         </div>
//     )
// }

// function AddEvent() {
//   const [userNumber, setNumber] = useState("");
//   const [list, setList] = useState([]);

//   const handleChange = (e) => {
//       let result = e.target.value;
//       result = parseInt(result);

//       if (isNaN(result)== true) {
//           alert("error")
//       } else{
//           if (result > 50) {
//               alert("greater")
//           }
//           else if(result < 0){
//               alert("lesser")
//           }else setNumber(result);
//       }
//     };
//     const handleClick = () => {
//         setList((prev) => {
//             let temp = [...prev,userNumber];
//             console.log(temp);
//             return prev
//         })
//         // console.log("click")
//         setNumber("");
//     }
//     return (
//         <div className="container">
//             <div>
//                 <input type="text" placeholder="Enter number btw 0 to 50" onChange={handleChange} value={userNumber}></input>
//                 <button onClick={handleClick}>Add</button>
//             </div>
//             <div style={{ width:"150px", height:"50px" , color : "black", border:"1px solid black",backgroundColor:"wheat", marginTop:"30px"}}>
                
//             </div>
//         </div>
//     )
// }
// export default AddEvent;