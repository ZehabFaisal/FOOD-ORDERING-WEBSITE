import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [form_data, setForm_Data] = useState({ email: '', password: '' });

  const handle_Change = (e) => {
    setForm_Data({ ...form_data, [e.target.name]: e.target.value });
  };

  const Form_Submit = (e) => {
    e.preventDefault();
    if (!form_data.email || !form_data.password) {
      alert('Error! Please fill out both fields before logging in.');
      return;
    }
    localStorage.setItem('isLoggedIn', 'true');
    navigate('/');
  };

  return (
    <div className='flex justify-center items-center bg-gray-400 h-screen'>
      <div className='bg-white p-8 rounded-2xl shadow-md w-100 mt-10'>
        <h2 className='text-2xl text-center font-bold uppercase mb-6 underline'>
          Login - Foodie
        </h2>

        <form onSubmit={Form_Submit}>
          <label htmlFor='email' className='font-bold text-xl'>
            Email <span className='text-red-600 font-bold'>*</span>
          </label>
          <br />
          <input type='email' id='email' name='email' value={form_data.email} onChange={handle_Change} 
            placeholder='Enter your email address...' className='border rounded-lg p-2 w-full mt-2'
          />
          <br /> <br />

          <label htmlFor='pwd' className='font-bold text-xl'> Password <span className='text-red-600
            font-bold'> * </span>
          </label>
          <br />

          <input type='password' id='pwd' placeholder='Enter your password...' value={form_data.password}
            name='password' onChange={handle_Change} className='border rounded-lg p-2 w-full mt-2' />
          <br /> <br />

          <button type='submit'className='bg-orange-500 text-white font-semibold rounded-lg py-2 w-30
            hover:bg-orange-700 hover:font-bold transition duration-300 cursor-pointer
            text-xl ml-25 mt-3'> Login
          </button>
          <br /> <br />

          <span className='text-blue-600 font-semibold text-[20px]'> Don't have an account?{' '}
            <Link to='/signup' className='text-blue-900 hover:text-red-600 hover:underline'> Sign Up </Link>
          </span>
        </form>
      </div>
    </div>
  );
};

export default Login;