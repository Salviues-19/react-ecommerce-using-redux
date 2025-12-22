import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { useState } from "react";
import './Navbar.css';

function Navbar() {
  const { cart } = useContext(CartContext);


  const totalQty = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );


  return (
    <>



      <nav className="navbar" style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #5b21b6 100%)",
        color: "#fff",
        boxSizing: "border-box",
        zIndex: 1000
      }}>
        <h2 style={{ margin: 0, fontSize: "20px" }}>MyStore</h2>
        <div style={{ display: "flex", gap: "20px", }}>
          <Link className="nav-link" to="/">Home</Link>
          <Link className="nav-link" to="/products">Products</Link>

          <Link className="nav-link" to="/cart"> Cart ({totalQty})</Link>

        </div>

      </nav>
    </>
  )
}

export default Navbar