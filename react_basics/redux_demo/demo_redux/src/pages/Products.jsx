import React from 'react';
// import {getAllProducts} from "../store/reducers/productSlice";
import { useState, useEffect } from 'react';
import myAPI from '../api';

function Products() {
    const [Products,setProducts] = useState("")
    // return (
    //     useEffect(()=>{
    //         fetch("https://localhost:4000/products")
    //         .then(res => res.json())
    //         .then(json => {
    //         setProducts(json);
    //             })
     
    //     },[])
    // )
    const getProducts = async () => {
        try {
            //handle api call
            const res = await myAPI.getAllProducts();
            console.log(res)
        } catch (err) {
            console.log("err", err)
        }
    };
    useEffect(() => {
        getProducts();
    }, [])
    return <div>Products</div>
}
export default Products;