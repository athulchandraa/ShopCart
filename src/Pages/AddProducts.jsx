import React, { useEffect, useRef, useState } from 'react'
import { FiPlusCircle } from "react-icons/fi";
import { toast } from 'react-toastify';
import { product_Save, product_View } from '../ApiService';





function AddProducts() {

    

    //state creation for storing input values
    const [data,setData]=useState({"name":"","category":"","price":"","Disc_price":"","Desc":"","image":"","stock":"","star":""})
    
    
    

    const handleAddProducts=async (data)=>{
        const {name,category,price,Disc_price,Desc,image,stock,star}=data
        if(name && category && price && Disc_price && Desc && image && stock && star){
            const response= await product_Save(data)
            if(response.status==201){
                setData({"name":"","category":"","price":"","Disc_price":"","Desc":"","image":"","stock":"","star":""})
                toast.success("Item Added successfully !")
            }
            
        }else{
            toast.info("Please fill all the inputs before adding...")
        }
    }
    

  return (
    <div className='p-5'>
        {/* two divs */}
       <div className='grid grid-cols-4 gap-4'>
         {/* First Div */}
         <div className='col-span'></div>
        <div className='col-span-4'>
            <div className='shadow h-fit p-3'>
                <div className='flex items-center gap-2'>
                    <div className='w-fit bg-purple-200 p-2 rounded'>
                        <FiPlusCircle className='text-3xl text-purple-700'/>
                    </div>
                    <div>
                        <p className='text-2xl font-medium'>Add New Products</p>
                        <p className='text-gray-400'>Fill in the details to add a new product</p>
                    </div>
                </div>
                <form className='my-8'>
                    {/* input Box */}
                    <input value={data.name} onChange={(e)=>setData({...data,name:e.target.value})} className='border w-full border-gray-400 rounded px-3 py-1.5 my-3' type="text" placeholder='Enter product name'/>
                    <select value={data.category} onChange={(e)=>setData({...data,category:e.target.value})} className='border w-full py-1.5 rounded border-gray-400 px-3' name="Category" id="">
                        <option value="" hidden>Select category</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Clothing">Clothing</option>
                        <option value="Footwear">Footwear</option>
                        <option value="Laptops & Accessories">Laptops & Accessories</option>
                        <option value="Home & Kitchen">Home & Kitchen</option>
                        <option value="Books">Books</option>
                    </select>
                    <input value={data.price} onChange={(e)=>setData({...data,price:e.target.value})} className='border w-full border-gray-400 rounded px-3 py-1.5 my-3' type="number" placeholder='Enter price (₹) '/>
                    <input value={data.Disc_price} onChange={(e)=>setData({...data,Disc_price:e.target.value})} className='border w-full border-gray-400 rounded px-3 py-1.5 my-3' type="number" placeholder='Discount price'/>
                    <textarea value={data.Desc} onChange={(e)=>setData({...data,Desc:e.target.value})} name="" id="" className='border w-full h-30 px-3 rounded px-3 py-1.5 my-3 border-gray-400' placeholder='Enter Product description'></textarea>
                    <input value={data.image} onChange={(e)=>setData({...data,image:e.target.value})} className='border w-full border-gray-400 rounded px-3 py-1.5 my-3' type="text" placeholder='Upload product Image URL'/>
                    <input value={data.stock} onChange={(e)=>setData({...data,stock:e.target.value})} className='border w-full border-gray-400 rounded px-3 py-1.5 my-3' type="number" placeholder='Enter Stock '/>
                    <select value={data.star} onChange={(e)=>setData({...data,star:e.target.value})} className='border w-full py-1.5 rounded border-gray-400 px-3' name="Category" id="">
                        <option value="" hidden>Rating</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                    </select>
                    <div className='flex justify-between mt-10 flex-wrap'>
                        <button className='bg-gray-300 px-5 font-medium py-1.5 rounded cursor-pointer mt-2'>Reset</button>
                        <button onClick={()=>handleAddProducts(data)} className='bg-purple-700 text-white cursor-pointer px-5 font-medium py-1.5 rounded flex items-center gap-2 mt-2'><FiPlusCircle/> Product</button>
                    </div>
                </form>
            </div>
        </div>
        {/* Second Div */}
        <div className='col-span-1'></div>
       </div>
    </div>
  )
}

export default AddProducts