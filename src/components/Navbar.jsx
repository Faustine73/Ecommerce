import React from 'react';
import "./Navbar.css";
import {Link} from 'react-router-dom';
import {FileSearch, search} from 'phosphor-react'
import {ShoppingCart} from 'phosphor-react' 
const Navbar = () => {
  return (
    <div className='navbar'>
      <div className='links'>
          <Link to="/search">
               
          <input type='text' placeholder='search here' className=" ml-29" />
          </Link>
          <Link className='text-red-500' to="/">Shop</Link>
          <Link to="/cart">
          <ShoppingCart size={32}/>
          </Link>
      </div>
    </div>
  )
}


export default Navbar
