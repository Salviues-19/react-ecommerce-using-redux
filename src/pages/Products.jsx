import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

function Products(){
    const[products, setProducts] = useState([])
    const[loading, setLoading] = useState(true);
    const[error, setError] = useState("");

    useEffect(()=>{
         fetch("https://fakestoreapi.com/products")
         .then(res =>{
            if(!res.ok) throw new Error("Failed to fetch") ;
            return res.json()
         })
         .then(data =>{ 
            setProducts(data)
             setLoading(false)
         })
         .catch(()=>{
            setError("Something went wrong")
            setLoading(false)
         })
        
    },[])

    if(loading) return <p>Loading....</p>
    return(
        <>
        <div style={{display:"flex", marginTop:"10px", flexWrap:"wrap", gap:"20px"}}>
           {products.map(product=>(
            <ProductCard key={product.id} product={product} />
           ))}
        </div>
        
        </>
    )
}

export default Products