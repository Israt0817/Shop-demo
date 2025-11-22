import React from "react";
import { Routes, Route } from "react-router-dom";

import Header from './Components/Homepage/Header'
import Body from './Components/Homepage/Body'
import Shop from './Components/ShopPage/Shop'
import AboutUs from "./Components/Others/AboutUs";
import Contact from "./Components/Others/Contact"
import Cart from "./Components/ShopPage/Cart";


function App() {
 

  return (
    <div>
    <Header/>
    <Cart/>
    

     <Routes>
      <Route path="/" element={<Body/>} ></Route>
      <Route path="/shop" element={<Shop/>} />
      <Route path="/about" element={<AboutUs/>} ></Route>
      <Route path="/contact" element={<Contact/>}></Route>
      

    </Routes>
    </div>
  
  )
}

export default App
