import React, { useState } from 'react'
import Cart from './Cart'
import products from '../../data/products'
function Cartsection({addToCart}) {


  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");


  const filteredProducts = products.filter((product) => {

  const matchesSearch = product.name
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesCategory =
    category === "All" || product.category === category;

  return matchesSearch && matchesCategory;

});

  return (
    <section className='py-12 px-6 bg-gray-50'>
      <h2 className='text-2xl font-bold text-center mb-8'>
        Our Products
      </h2>
      <div className="flex flex-col md:flex-row gap-4 mb-8">
       <input
        type="text"
        placeholder="Search products..."
        className="border p-3 rounded-lg w-full mb-8"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <select
  className="border p-3 rounded-lg mb-8 ml-4"
  value={category}
  onChange={(e)=>setCategory(e.target.value)}
>

<option value="All">All</option>
<option value="Mobile">Mobile</option>
<option value="Laptop">Laptop</option>
<option value="Accessories">Accessories</option>
<option value="Wearables">Wearables</option>

</select>
</div>



      <div className='grid md:grid-cols-3 gap-6'>
        {filteredProducts.map((product) => (
          <Cart
            key={product.id}
            title={product.name}
            description={product.description}
            image={product.image}
             price={product.price}
  category={product.category}
  addToCart={() => addToCart(product)}

          />
        ))}
      </div>
    </section>
  )
}

export default Cartsection