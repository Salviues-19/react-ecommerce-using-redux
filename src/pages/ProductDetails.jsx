import React, {  useContext, useEffect, useState } from "react";
import { CartContext } from "../context/CartContext";
import { useParams } from "react-router-dom";
import './Page.css';



function ProductDetails(){
    const[products, setProducts] = useState(null);
    const{cart, setCart} = useContext(CartContext);
    const{id} = useParams();

    useEffect(()=>{
        fetch(`https://fakestoreapi.com/products/${id}`)
        .then(res=>{
            if(!res.ok) throw new Error("Product not found") ;
            return res.json()
        })
        .then(data=>setProducts(data))
        .catch(()=>setProducts(null))
    },[id])

    const addToCart=()=>{
        if(!products) return;
         const existingItem = cart.find(item=>item.id === products.id)
    if(existingItem){
        alert("product already in the cart")
        const updateCart = cart.map(item =>item.id === products.id?{...item, quantity:item.quantity+1}:item)
        setCart(updateCart)
    }else{
        setCart([...cart, {...products,quantity:1}])
    }

}


    if(!products) return <p>Loading...</p>;
    return(
        <>
        <div style={{padding: "20px"}}>
            <img
            src={products.image}
            alt={products.title}
            style={{width: "200px"}}
            />

            <h4>{products.title}slice(0, 30)</h4>
            <p>{products.description}</p>
            <h3>₹{products.price}</h3>

            <button  className="add-to-cart-btn" onClick={addToCart}>
               Add to cart
            </button>
        </div>
        </>
    )
}

export default ProductDetails