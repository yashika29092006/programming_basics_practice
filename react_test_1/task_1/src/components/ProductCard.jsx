import "../App.css";
import { useState } from "react";


function ProductCard({image}) {
    const[car1,setCard1] = useState(0);
  return (
    // <h2>hello world</h2>
    <div className="container">
        <img src={image} className="image" alt="error"/>
        <div className="details"> 
        <div className="info">
            <div className="title">
            <p className="name" style={{color:"black"}}>Snicker OFF - White</p>
            <button className="increment" style={{color:"white"}}onClick={()=> setCard1(car1 + 1)} >+</button></div>
            <p className="brand" style={{color:"black"}}>Nike</p>
            <div className="value">
            <p className="price" style={{color:"black"}}>$38.0</p>
            <p className="inc">Items:&nbsp;{car1}</p>
            </div>  
        </div>
        </div>
        
    </div>
  );
}

export default ProductCard;
