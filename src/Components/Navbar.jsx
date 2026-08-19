import React from 'react'
import { PiShoppingBagOpenFill } from "react-icons/pi";
import { Link } from 'react-router-dom';
import { LuBox } from "react-icons/lu";
import { MdOutlineShoppingCart } from "react-icons/md";
import AddProducts from '../Pages/AddProducts';
import Orders from '../Pages/Orders';


function Navbar() {
  return (
    <div className=''>
        <div className='w-full shadow h-fit py-2'>
            <div className='flex justify-between flex-wrap'>
                {/* Name and LOgo */}
            <Link to={'/'}>
            <div className='flex items-center'>
                <PiShoppingBagOpenFill className='text-6xl text-purple-700'/>
                <p className='text-3xl font-medium'>Shop<span className='text-purple-700'>Cart</span></p>
            </div>
            </Link>
            {/* NavLinks */}
            <div className='flex items-center gap-5 mx-10'>
                <Link to={'/addedproducts'} className='flex items-center gap-1 hover:text-purple-700 transition-colors'><LuBox className='text-xl'/>Products</Link>
                <Link to={'/orders'} className='flex items-center gap-1 hover:text-purple-700 transition-colors'><MdOutlineShoppingCart className='text-xl'/>Orders</Link>
            </div>
            </div>
        </div>
    </div>
  )
}

export default Navbar