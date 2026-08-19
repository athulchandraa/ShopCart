import React from 'react'
import { LuShoppingCart } from "react-icons/lu";
import { toast } from 'react-toastify';
import { GoDotFill } from "react-icons/go";
import { FaStar } from "react-icons/fa6";
import { useLocation } from 'react-router-dom';

function ProductDetails() {
    const location=useLocation()
    const {product}=location.state
    

    const TobeReleased=()=>{
        toast.info("Feature will be enabled soon !")
    }



  return (
    <div className='p-3'>
        <div className='grid sm:grid-cols-1 lg:grid-cols-2 gap-3 shadow rounded h-fit p-3'>
            {/* image grid */}
            <div className='shadow rounded bg-gray-300 flex justify-center items-center'>
                <img className='h-150 w-fit rounded' src={product.img} alt="No Image found" />
            </div>
            {/* Details Grid */}
            <div className='shadow rounded p-5'>
                <div>
                    <div className='flex justify-between items-center my-5'>
                        <p className='flex items-center gap-1'>{product.review}<FaStar className='text-purple-700'/>(1 reviews)</p>
                        <div className='flex items-center'>
                            {
                            product?.stock==0 ? <div className='flex items-center gap-2'><GoDotFill className='text-red-500'/>
                            <p className='text-red-500'>Out Of stock</p></div>
                              : <div className='flex items-center gap-2'><GoDotFill className='text-green-500'/>
                            <p className='text-green-500'>In stock</p></div>
                             
                            }
                        </div>
                    </div>
                </div>
                <p className='text-2xl font-medium'>{product.name}</p>
                <p className='text-gray-500 text-sm'>{product.desc}</p>
                <div className='my-5 flex items-center gap-5'>
                    <p className='text-purple-700 text-2xl font-medium'>&#8377;{product.disc_price}</p>
                    <p className='text-gray-500 line-through text-sm'>&#8377;{product.price}</p>
                </div>
                <hr />
                <div className='my-10 flex gap-5'>
                    <button onClick={TobeReleased} className='text-white bg-purple-700 px-3 py-1 flex items-center gap-1 rounded font-medium'><LuShoppingCart className='text-xl'/>Add to Cart</button>
                    <button onClick={TobeReleased} className='border border-purple-700 px-3 rounded py-1 font-medium text-purple-900'>Buy Now</button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default ProductDetails