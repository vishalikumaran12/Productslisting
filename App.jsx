import React, { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './assets/Components/Navbar'
import Footer from './assets/Components/Footer'

import Home from './Pages/Home'
import CartPage from './assets/Components/CartPage'


function App() {

const [cart,setCart] = useState([]);


const addToCart = (product)=>{

 setCart((previousCart)=>{

  const existing = previousCart.find(
    item => item.id === product.id
  );


  if(existing){

    return previousCart.map(item =>
      item.id === product.id
      ? {...item, quantity:item.quantity + 1}
      : item
    )

  }


  return [
    ...previousCart,
    {...product, quantity:1}
  ]

 });

}



return (

<BrowserRouter>

<Navbar cart={cart}/>

<Routes>


<Route
path="/"
element={
<Home addToCart={addToCart}/>
}
/>


<Route
path="/cart"
element={
<CartPage 
cart={cart}
setCart={setCart}
/>
}
/>


</Routes>


<Footer/>

</BrowserRouter>

)

}

export default App