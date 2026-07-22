import React from 'react'
import Cartsection from '../assets/Components/Cartsection'

function Home({addToCart}) {

  return (
    <>
      <Cartsection addToCart={addToCart}/>
    </>
  )
}

export default Home