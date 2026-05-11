import React from 'react';
import Navbar from '../src/Components/Navbar';
import Footer from '../src/Components/Footer';
import {Routes, Route} from 'react-router-dom'
import HomePage from '../src/Pages/HomePage';
import Login from '../src/Pages/Login';
import SignUp from '../src/Pages/SignUp';
import Cart from '../src/Components/Cart';
import Checkout from '../src/Components/Checkout';
import { ToastContainer } from 'react-toastify';

const App = () => {
  return (
    <div>
      <ToastContainer />
      <Navbar />
      <Routes>
         <Route path='/' element={<HomePage />} />
         <Route path='/cart' element={<Cart />} /> 
         <Route path='/login' element={<Login />} /> 
         <Route path='/signup' element={<SignUp />} /> 
         <Route path='/checkout' element={<Checkout />} /> 
      </Routes>
      <Footer />
    </div>
  )
} 

export default App;