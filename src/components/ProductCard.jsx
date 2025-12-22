import { Link } from "react-router-dom";



function ProductCard({product}){
    return(
        <div 
        style={{
        width: "220px",
        border: "1px solid #ddd",
        padding: "12px",
        borderRadius: "6px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "300px" ,
         boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15), 0 2px 4px rgba(0, 0, 0, 0.1)"
      
      }} >

<div style={{ textAlign: "center" }}>

     <img src={product.image}  alt={product.title}
         style={{
            width: "100px",
            height: "120px",
            objectFit: "contain"
          }}/>
</div>
     

        <h4  style={{
          fontSize: "14px",
          height: "40px",
          overflow: "hidden"
        }}>{product.title.slice(0, 30)}...</h4>

      <p style={{ fontWeight: "bold" }}>₹{product.price}</p>

      <Link to={`/products/${product.id}`} style={{
          textAlign: "center",
          padding: "8px",
          background: "#421cebff",
          color: "#fff",
          borderRadius: "4px",
          textDecoration: "none"
        }}>View Details</Link>

        </div>
    )
}

export default ProductCard