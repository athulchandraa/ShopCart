import  { useEffect, useState } from 'react'
import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { GrAnalytics } from "react-icons/gr";
import { FiBox } from "react-icons/fi";
import { HiOutlineCurrencyRupee } from "react-icons/hi";
import { RiShoppingBagLine } from "react-icons/ri";
import { BsBoxSeam } from "react-icons/bs";
import { Link } from 'react-router-dom';
import { order_View } from '../ApiService';
import { toast } from 'react-toastify';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement,Tooltip,Legend)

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

function Orders() {
    const [order,setOrder]=useState([])
    console.log(order);
    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const[label,setLabel]=useState([])
    const[value,setValue]=useState([])

    const ColorPallette=['#2596be','#dd6c44','#07528c','#00FF32','#FFE900','#FF0000']
    const backgroundColor=label.map((value,index)=>ColorPallette[index%ColorPallette.length])

    const data={
        labels:label,
        datasets:[{
        data:value,
        backgroundColor
        }]
    }
    

    useEffect(()=>{
        OrderDisplay()
    },[])

    const OrderDisplay=async ()=>{
        const response=await order_View()
            setOrder(response.data)
        
        //for analysis
        const output={}
        response.data.forEach(item=>{
            const currentCategory=item.category
            if(currentCategory in output){
                output[currentCategory]+=Number(item.orders)
            }else{
                output[currentCategory]=Number(item.orders)
            }
            
        })
        setLabel(Object.keys(output))
        setValue(Object.values(output))
        console.log(output);
        
    }
    //Total Revenue
    const TotalRevenue=order.reduce((total,item)=>(
        total+Number(item.disc_price)*Number(item.orders)
    ),0)
    




  return (
    <div className='p-5 w-full'>
        <div className='flex justify-between items-center flex-wrap'>
            <div>
                <p className='text-2xl font-medium'>Products</p>
                <p className='text-sm text-gray-500'>Manage your store products and inventory</p>
            </div>
            <button onClick={handleOpen} className='flex items-center gap-3 bg-purple-700 px-3 py-1.5 rounded text-white font-medium cursor-pointer'><GrAnalytics /> Analytics</button>
        </div>
        <div className='grid sm:grid-cols-2 lg:grid-cols-3 my-5 gap-5'>
            <div className='shadow p-2  flex justify-center'>
                <div className='flex items-center gap-5'>
                    <div className=' w-fit bg-purple-300 rounded p-2'>
                    <FiBox className='text-3xl text-purple-700'/>
                </div>

                
                <div>
                    <p className='font-medium'>Total Products</p>
                    { 
                        <p className='text-3xl font-medium'>{order.length}</p>
                    }
                </div>
                </div>
            </div>
            {/* Total Revenue */}
            <div className='shadow rounded p-2 flex justify-center'>
                <div className='flex items-center gap-5'>
                    <div className=' w-fit bg-green-300 rounded p-2'>
                    <HiOutlineCurrencyRupee className='text-3xl text-green-700'/>
                </div>
                <div>
                    <p className='font-medium'>Total Revenue</p>
                        <p className='text-3xl font-medium'>&#8377;{TotalRevenue}</p>
                </div>
                </div>
            </div>
            {/* Total Orders */}
            {/* <div className='shadow rounded p-2 flex justify-center'>
                <div className='flex items-center gap-5'>
                    <div className=' w-fit bg-blue-300 rounded p-2'>
                    <RiShoppingBagLine className='text-3xl text-blue-700'/>
                </div>
                <div>
                    <p className='font-medium'>Total Orders</p>
                    <p className='text-3xl font-medium'>1,248</p>
                </div>
                </div>
            </div> */}
            {/* Total Out of Stock */}
            
            <div className='shadow rounded p-2 flex justify-center'>
                <div className='flex items-center gap-5'>
                    <div className=' w-fit bg-yellow-200 rounded p-2'>
                    <BsBoxSeam className='text-3xl text-yellow-700'/>
                </div>
                <div>
                    <p className='font-medium'>Out of stock Products</p>
                    <p className='text-3xl font-medium'>{order.filter(item=>item.stock==0).length}</p>
                </div>
                </div>
            </div>
        </div>
        {/* Cards */}
        <div className='grid sm:grid-cols-2 lg:grid-cols-5 shadow my-5'>
            {/* Duplication occures here */}
            
                {
                    order?.map(item=>(
                        <div className='shadow m-2 rounded'>
                {/* image */}
                <div className='flex justify-center mt-2'>
                    <Link to={`/productdetails/${item.id}`} state={{product:item}}><img className='shadow' style={{height:'175px',width:'200px'}} src={item.img} alt="" /></Link>
                </div>
                <div className='mx-6 my-3'>
                    <p className='text-purple-700 bg-purple-300 px-3 rounded-xl text-xs font-medium w-fit'>{item.category}</p>
                    <p className='font-medium'>{item.name}</p>
                    <p className='font-medium'>&#8377;{item.disc_price}</p>
                    <div>
                        <p className='text-green-700 font-medium mt-2'>Total Orders : {item.orders}</p>
                    </div>
                </div>
            </div>
                    ))
                }
            
        </div>    
        {/* Modal */}
        <div>
                <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Pie Chart Based on Category Orders
          </Typography>
          <Pie data={data}/>
        </Box>
      </Modal>
        </div>     
    </div>
  )
}

export default Orders