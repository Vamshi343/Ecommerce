import React from 'react'
import './App.css';

import Home from './Pages/Home/Home'
import StoreNavbar from './Components/Navbar/Navbar'
import Product from './Pages/Product/Product'
import CartPage from './Pages/CartPage/Cart.jsx' // ✅ added
import { Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Checkout from './Pages/Checkout/Checkout';
import Login from './Pages/Login/Login.jsx';
import Register from './Pages/Register/Register.jsx';


function App() {
  return (
    <div style={{ overflow: 'hidden' }}>
      <>
        <StoreNavbar />
        <ToastContainer position="top-right" autoClose={2000} />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/Product/:id' element={<Product />} />
          <Route path='/MyCart' element={< CartPage />} />
          <Route path='/checkout' element={<Checkout />} />
          <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
        </Routes>
      </>
    </div>
  )
}

export default App
