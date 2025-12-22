import logo from './logo.svg';
import './App.css';
import { CartContext } from './context/CartContext';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import {  useState } from 'react';
import Navbar from './components/Navbar';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Home from './pages/Home';
function App() {
  const[cart, setCart] = useState([])
  return (
   <CartContext.Provider value={{cart, setCart}} >
     <BrowserRouter>
      <Navbar/>
       <div style={{ paddingTop: "80px" }}>
           <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/products' element={<Products/>}/>
        <Route path='/products/:id' element={<ProductDetails/>}/>
        <Route path='/cart' element={<Cart/>}/>

      </Routes>
       </div>
      
     </BrowserRouter>
   </CartContext.Provider>
  );
}

export default App;
