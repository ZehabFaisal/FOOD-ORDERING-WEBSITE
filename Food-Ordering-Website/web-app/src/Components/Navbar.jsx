import React, { useContext, useEffect, useState } from 'react'
import { BiCart, BiUser } from "react-icons/bi";
import { Link, useNavigate } from 'react-router-dom';
import { Link as ScrollLink } from 'react-scroll';
import { ShopContext } from "./ShopContext";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState();
  const [LoggedIn, setLoggedIn] = useState(false);
  const { quantity } = useContext(ShopContext);

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    setLoggedIn(loggedIn);
  }, []);

  const Handle_Scroll = () => {
    setIsScrolled(window.scrollY > 300);
  };

  useEffect(() => {
    window.addEventListener('scroll', Handle_Scroll);
    return () => window.removeEventListener('scroll', Handle_Scroll);
  }, []);

  const Handle_Logout = () => {
    localStorage.removeItem('isLoggedIn');
    setLoggedIn(false);
  }

  return (
    <div className={`fixed top-0 left-0 transition-all z-50 duration-500 ${isScrolled ?
      "bg-gray-500 text-black w-full shadow-md py-4" : "bg-black text-white w-full py-6"} px-24
      flex gap-80 justify-between items-center`}>
      <div className='text-2xl font-bold'> Foodie </div>

      <div className='justify-center items-center'>
        <ul className='flex space-x-10 text-[16px] font-semibold uppercase'>
          <li>
            <ScrollLink to='home' smooth={true} offset={-100} duration={600} spy={true} activeClass="active"
              className='cursor-pointer hover:text-white transiton hover:border-b-3 duration-500' >
              Home
            </ScrollLink>
          </li>

          <li>
            <ScrollLink to='dishes' smooth={true} offset={-100} duration={600} spy={true} activeClass="active"
              className='cursor-pointer hover:text-white transiton hover:border-b-3 duration-500' >
              Dishes
            </ScrollLink >
          </li>

          <li>
            <ScrollLink to='contact' smooth={true} offset={-100} duration={600} spy={true} activeClass="active"
              className='cursor-pointer hover:text-white transiton hover:border-b-3 duration-500' >
              Contact
            </ScrollLink>
          </li>
        </ul>
      </div>

      <div className='flex items-center space-x-6'>
        <Link to={"/cart"} className='relative'>
          <BiCart className='text-2xl cursor-pointer' size={25} />
          {
            quantity > 0 && (
              <span className='absolute -top-2 -right-2 bg-red-500 rounded-full text-xs h-5 w-5 items-center
                justify-center flex text-white'> {quantity} </span>
            )
          }
        </Link>

        <div className='flex items-center gap-4'>
          {
            LoggedIn ? (
              <button onClick={Handle_Logout} className='text-xl bg-red-500 px-3 py-2 rounded-lg cursor-pointer 
                font-semibold hover:bg-red-400 hover:font-bold transition duration-300'> Logout
              </button>
            ) : 
            (
              <>
                <Link to="/login"> <button className='text-[18px] bg-orange-700 px-3 py-2 rounded-lg cursor-pointer 
                  font-semibold hover:bg-orange-400 hover:font-bold transition duration-300'> Login </button>
                </Link>

                <Link to="/signup"> <button className='text-[18px] bg-orange-500 px-3 py-2 rounded-lg cursor-pointer
                  font-semibold hover:bg-orange-700 hover:font-bold transition duration-300 -mr-10'> SignUp </button>
                </Link>
              </>
            )
          }
        </div>
      </div>
    </div>
  )
}
export default Navbar;