import { useState } from "react";
import "../components/Card.css"
import first from '../assets/react.svg'

function ProductCard(){
    return (
        <div className="container">
            <div className="card">
                <img className="image" src={first} alt="error"></img>
                <h3>React</h3>
                <p>Price: 100000</p>
            </div>
            <div className="card">
                <img className="image" src={first} alt="error"></img>
                <h3>React</h3>
                <p>Price: 100000</p>
            </div>
            <div className="card">
                <img className="image" src={first} alt="error"></img>
                <h3>React</h3>
                <p>Price: 100000</p>
            </div>
            <div className="card">
                <img className="image" src={first} alt="error"></img>
                <h3>React</h3>
                <p>Price: 100000</p>
            </div>
        </div>
    )
}
export default ProductCard;
