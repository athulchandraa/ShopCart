import * as React from 'react';
import { useEffect, useState } from 'react'
import { IoSearch } from "react-icons/io5";
import { FiBox, FiPlus, FiPlusCircle } from "react-icons/fi";
import { FaEye } from "react-icons/fa";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import { CiFilter } from "react-icons/ci";
import { delete_item, edit_item, product_View } from '../ApiService';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { FaEdit } from "react-icons/fa";
import { toast } from 'react-toastify';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { FaBackward } from "react-icons/fa";
import { FaForward } from "react-icons/fa";
import { useMemo } from 'react';





const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

function Product() {
    const Navigate=useNavigate()

    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    
    const Display=async ()=>{
            const response=await product_View()
            console.log(response);
            setDisplay(response.data)
            setDummy(response.data)
        }

    const[display,setDisplay]=useState([])
    const [editInp,setEditInp]=useState({})
    const[currentPage,setCurrentPage]=useState(1)
    const[SearchKey,setSearchKey]=useState("")
    const[dummy,setDummy]=useState([])
    const[filter,setFilter]=useState()
    

    //Searching Items
    const SearchOutput=useMemo(()=>{
    setDisplay(dummy.filter(item=>item.name.toLowerCase().includes(SearchKey.toLowerCase())))
    },[SearchKey])

    //filter By Category
    const filterCategory=useMemo(()=>{
        setDisplay(dummy.filter(item=>item.category==filter))
    },[filter])


    useEffect(()=>{
        Display()
    },[])

    // edit
    const edit=(id)=>{
        console.log(id);
        handleOpen()
        setEditInp(display.find(item=>item.id==id))
        
        
    }

    // update json After clicking Update btn
    const editItem=async(id,editInp)=>{
        const response=await edit_item(id,editInp)
       if(response.status==200){
         Display()
        handleClose()
        toast.success("Updated Succesfully")
       }else{
        toast.warning("Something went wrong!")
       }
    }

    // Delete Product
    const handleDlt=async (id)=>{
        const dltResponse=confirm("Are you sure want to delete this item ?")
        if(dltResponse){
            const response=await delete_item(id)
            if(response.status==200){
                toast.success("Item deleted successfully")
                Display()
            }
        }
    }

    //View Items in detail
    const viewItem=(item)=>{
        Navigate(`/viewaddedproducts/${item.id}`,{
            state:{items:item}
        })
    }

    // pagination
    const cardsPerPage=5;
    const lastIndexofPage=currentPage*cardsPerPage
    const FirstIndexofPage=lastIndexofPage-cardsPerPage
    const CurrentProduct=display.slice(FirstIndexofPage,lastIndexofPage)
    const TotalPage=Math.ceil(display.length/cardsPerPage)
    


  return (
    <div>
        <div className='col-span-3 shadow'>
            <div className='p-3'>
                <div className='flex items-center justify-between shadow p-2 flex-wrap'>
                    <div className='flex items-center gap-3'>
                    <div className='w-fit bg-purple-200 rounded'>
                        {/* box */}
                        <FiBox className='text-5xl p-1 text-purple-700'/>
                    </div>
                    <div>
                        <p className='text-2xl font-medium'>Your Products</p>
                        <p className='text-gray-500'>Manage and view all the products you added</p>
                    </div>
                </div>
                {/* Filter */}
                <div className='flex bg-purple-700 px-3 rounded py-1 w-fit text-white my-2 lg:my-0'>
                    <select onChange={(e)=>setFilter(e.target.value)} name="" id="" className='w-25'>
                        <option value="" hidden className=''>Filter</option>
                        <option className='text-purple-700' value="Electronics">Electronics</option>
                        <option className='text-purple-700' value="Clothing">Clothing</option>
                        <option className='text-purple-700' value="Footwear">Footwear</option>
                        <option className='text-purple-700' value="Laptops & Accessories">Laptops & Accessories</option>
                        <option className='text-purple-700' value="Home & Kitchen">Home & Kitchen</option>
                        <option className='text-purple-700' value="Books">Books</option>
                    </select>
                    
                </div>
                <div>
                    <button onClick={()=>Display()} className='text-red-600'>Clear All filters</button>
                </div>
                <div className='flex items-center'>
                    <input onChange={(e)=>setSearchKey(e.target.value)} className='border py-1.5 px-3 rounded border-gray-500 w-70' type="text" placeholder='Search products...' />
                    <IoSearch className='text-3xl text-gray-500 -ml-8' />
                </div>
                </div>
                <div>
                     <Modal
                    open={open}
                    onClose={handleClose}
                    aria-labelledby="modal-modal-title"
                    aria-describedby="modal-modal-description"
                >
                    <Box sx={style}>
                        <input value={editInp.name} onChange={(e)=>setEditInp({...editInp,name:e.target.value})} className='border w-full border-gray-400 rounded px-3 py-1.5 my-3' type="text" placeholder='Enter product name'/>
                                            <select value={editInp.category} onChange={(e)=>setEditInp({...editInp,category:e.target.value})} className='border w-full py-1.5 rounded border-gray-400 px-3' name="Category" id="">
                                                <option value="" hidden>Select category</option>
                                                <option value="Electronics">Electronics</option>
                                                <option value="Clothing">Clothing</option>
                                                <option value="Footwear">Footwear</option>
                                                <option value="Laptops & Accessories">Laptops & Accessories</option>
                                                <option value="Home & Kitchen">Home & Kitchen</option>
                                                <option value="Books">Books</option>
                                            </select>
                                            <input value={editInp.price} onChange={(e)=>setEditInp({...editInp,price:e.target.value})} className='border w-full border-gray-400 rounded px-3 py-1.5 my-3' type="text" placeholder='Enter price (₹) '/>
                                            <input value={editInp.Disc_price} onChange={(e)=>setEditInp({...editInp,Disc_price:e.target.value})} className='border w-full border-gray-400 rounded px-3 py-1.5 my-3' type="text" placeholder='Discount price'/>
                                            <textarea value={editInp.Desc} onChange={(e)=>setEditInp({...editInp,Desc:e.target.value})} name="" id="" className='border w-full h-30 px-3 rounded px-3 py-1.5 my-3 border-gray-400' placeholder='Enter Product description'></textarea>
                                            <input value={editInp.image} onChange={(e)=>setEditInp({...editInp,image:e.target.value})} className='border w-full border-gray-400 rounded px-3 py-1.5 my-3' type="text" placeholder='Upload product Image URL'/>
                                            <input value={editInp.stock} onChange={(e)=>setEditInp({...editInp,stock:e.target.value})} className='border w-full border-gray-400 rounded px-3 py-1.5 my-3' type="text" placeholder='Enter Stock '/>
                                            <select value={editInp.star} onChange={(e)=>setEditInp({...editInp,star:e.target.value})} className='border w-full py-1.5 rounded border-gray-400 px-3' name="Category" id="">
                                                <option value="" hidden>Rating</option>
                                                <option value="1">1</option>
                                                <option value="2">2</option>
                                                <option value="3">3</option>
                                                <option value="4">4</option>
                                                <option value="5">5</option>
                                            </select>
                                            <div className='flex justify-center mt-10'>
                                                
                                                <button onClick={()=>editItem(editInp.id,editInp)} className='bg-purple-700 text-white cursor-pointer px-5 font-medium py-1.5 rounded flex items-center gap-2'><FaEdit/> Update</button>
                                            </div>
                    </Box>
                </Modal>
                </div>
                {/* Cards */}
                <div className='grid sm:grid-cols-2 lg:grid-cols-5 shadow my-5'>
                    {/* Duplication occures here */}

                        {
                    CurrentProduct?.length>0 ?
                   
                   CurrentProduct?.map(item=>(
                     <div className='shadow m-2 rounded'>
                        {/* image */}
                        <div className='flex justify-center mt-2'>
                            <Link><img className='shadow' style={{height:'175px',width:'200px'}} src={item.image} alt="No Image Found!" /></Link>
                        </div>
                        <div className='mx-6 my-3'>
                            <p className='text-purple-700 bg-purple-300 px-3 rounded-xl text-xs font-medium w-fit'>{item.category}</p>
                            <p className='font-medium'>{item.name}</p>
                            <p className='font-medium text-purple-700'>&#8377;{item.Disc_price} <span className='text-sm text-gray-700 line-through'>&#8377;{item.price}</span><span className='text-xs ml-4 border px-3 rounded-xl'>{Math.round(((Number(item.price)-Number(item.Disc_price))/Number(item.price)*100))}%</span></p>
                            <div className='my-4 flex justify-between'>
                                <button onClick={()=>viewItem(item)} className='border p-2 rounded text-gray-500'><FaEye/></button>
                                <button onClick={()=>edit(item.id)} className='border p-2 rounded text-gray-500'><MdEdit /></button>
                                <button onClick={()=>handleDlt(item.id)} className='p-2 rounded text-red-500 bg-red-200'><MdDelete /></button>
                            </div>
                        </div>
                    </div>
                   )) :
                   <div className='w-full p-10'>
                    <p className='text-center text-red-700'>No Items Found</p>
                   </div>
                }


                </div>

                <div className='flex items-center gap-2 justify-center'>
                    {/* Pagination */}
                   <button onClick={()=>setCurrentPage(currentPage-1)} disabled={currentPage==1}><FaBackward /></button>
                   {currentPage} of {TotalPage}
                   <button onClick={()=>setCurrentPage(currentPage+1)} disabled={currentPage==TotalPage || TotalPage==0}><FaForward /></button>
                    
                </div>

            </div>
        </div>
    </div>
  )
}

export default Product