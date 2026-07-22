import React from 'react'
import { Link } from "react-router-dom";

function Navbar({ cart }) {

  return (
    <nav className="m-4 p-4 flex justify-between items-center bg-pink-500 rounded-lg shadow-lg">

      <h1 className="text-white uppercase font-bold text-xl">
        🏬 Shopping Cart
      </h1>


      <ul className="text-white flex gap-6 font-semibold">

        <li className="hover:text-yellow-300 cursor-pointer">
          <Link to="/">
            Home
          </Link>
        </li>


        <li className="hover:text-yellow-300 cursor-pointer">
          <Link to="/">
            Products
          </Link>
        </li>


        <li className="hover:text-yellow-300 cursor-pointer">
          Services
        </li>


        <li className="hover:text-yellow-300 cursor-pointer">
          Contact Us
        </li>


        <li className="hover:text-yellow-300 cursor-pointer">
          <Link to="/cart">
            🛒 Cart ({cart.length})
          </Link>
        </li>


      </ul>

    </nav>
  )
}

export default Navbar