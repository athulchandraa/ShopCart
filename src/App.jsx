import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import AddProducts from './Pages/AddProducts'
import Orders from './Pages/Orders'
import Navbar from './Components/Navbar'
import ProductDetails from './Pages/ProductDetails'
import { ToastContainer } from 'react-toastify'
import Product from './Pages/Product'
import ViewAddedProducts from './Pages/ViewAddedProducts'




function App() {
  

  return (
   <>
   <Navbar/>
   <Routes>
      <Route path='/' element={<AddProducts/>}/>
      <Route path='/orders' element={<Orders/>}/>
      <Route path='/productdetails/:id' element={<ProductDetails/>}/>
      <Route path='/addedproducts' element={<Product/>}/>
      <Route path='/viewaddedproducts/:id' element={<ViewAddedProducts/>}/>
   </Routes>
   <ToastContainer position="top-right" autoClose={5000} theme="colored"/>
   </>
  )
}

export default App
