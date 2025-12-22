import React from "react";
import { CartContext } from "../context/CartContext";
import { useContext } from "react";
import './Page.css';

function Cart() {
    const { cart, setCart } = useContext(CartContext)
   

    const removeItem =(id)=>{
        const updatedCart= cart.filter(item=>item.id !==id)
        setCart(updatedCart)

    }


   
    // 1 .increase Quantity

    const increaseQty=(id)=>{
        setCart(cart.map(item =>item.id===id?{...item, quantity:item.quantity+1}:item))
    }

    // 2. Decrease Quantity
    const decreaseQty =(id)=>{
        setCart(cart.map(item=>item.id===id?{...item, quantity:item.quantity-1}:item)
        .filter(item => item.quantity>0)
    )
    }

    // 3. Total price
    const totalPrice = cart.reduce((sum, item)=>sum+item.price * item.quantity, 0)

    if (cart.length === 0) {
  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h2>Your cart is empty 🛒</h2>
      <p>Add some products to continue shopping</p>
    </div>
  );
}
       
    return (
        <>
            <div className="cart-area" style={{ padding: "10px" }}>
                {cart.map(item => (
                    <div className="cart-contents" key={item.id} style={{ display: "flex",padding:"20px", alignItems:"center",justifyContent:"space-between",gap:"20px", background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
                         <img src={item.image} alt={item.title} style={{width:"50px", height:"50px"}}/>
                         
                           <div>{item.title.slice(0, 11)}</div>
                           <div>{item.price}</div>

                           
                           <button className="qty-btn decrease-btn" onClick={()=>decreaseQty(item.id)}>-</button>
                           <span>{item.quantity}</span>
                           <button  className="qty-btn increase-btn" onClick={()=>increaseQty(item.id)}>+</button>

                           <button className="rem-to-cart-btn" onClick={()=>removeItem(item.id)}>Remove</button>
                    </div>
                ))}

                <h3>Total: ₹{totalPrice.toFixed(2)}</h3>

            </div>

        </>
    )
}
export default Cart