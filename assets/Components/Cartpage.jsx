import React from 'react'


function CartPage({cart,setCart}) {


const increase = (id)=>{

setCart(cart.map(item =>
 item.id === id
 ? {...item, quantity:item.quantity+1}
 : item
))

}



const decrease = (id)=>{

setCart(cart.map(item =>
 item.id === id && item.quantity > 1
 ? {...item, quantity:item.quantity-1}
 : item
))

}



const removeItem=(id)=>{

setCart(
 cart.filter(item=>item.id!==id)
)

}



const total = cart.reduce(
(sum,item)=>
sum + item.price * item.quantity
,0
);



return (

<section className="p-6">

<h2 className="text-3xl font-bold mb-6">
My Cart 🛒
</h2>


{
cart.length===0 ?

<p>Your cart is empty</p>


:

cart.map(item=>(


<div
key={item.id}
className="flex items-center justify-between shadow-lg p-4 mb-4 rounded-lg"
>


<img
src={item.image}
className="w-32 h-32 object-contain"
/>


<div>

<h3 className="font-bold text-xl">
{item.name}
</h3>


<p>
₹{item.price}
</p>


<div>

<button
onClick={()=>decrease(item.id)}
className="px-3 bg-gray-300"
>
-
</button>


<span className="px-4">
{item.quantity}
</span>


<button
onClick={()=>increase(item.id)}
className="px-3 bg-gray-300"
>
+
</button>


</div>


</div>



<button
onClick={()=>removeItem(item.id)}
className="bg-red-500 text-white px-4 py-2 rounded"
>
Remove
</button>


</div>


))

}


<h2 className="text-2xl font-bold mt-6">
Total: ₹{total}
</h2>


</section>

)

}


export default CartPage