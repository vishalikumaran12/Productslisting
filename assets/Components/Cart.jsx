import React from 'react'

const Cart = ({title,description,image,price,category,addToCart}) => {
  return (
     <div className='text-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition'>
    <h3 className='text-xl font-semibold mb-2'>{title}</h3>
    <p className='text-gray-600'>{description}</p>
    <img
  src={image}
  alt={title}
  className="w-full h-48 object-contain rounded-lg m-4"></img>
  <p className="text-gray-500">
  {category}
</p>

<p className="text-green-600 font-bold">
  ₹{price}
</p>
<button
  onClick={addToCart}
  className="bg-pink-500 text-white px-4 py-2 rounded-lg mt-4 hover:bg-pink-600"
>
  Add to Cart 🛒
</button>
  </div>
  )
}

export default Cart