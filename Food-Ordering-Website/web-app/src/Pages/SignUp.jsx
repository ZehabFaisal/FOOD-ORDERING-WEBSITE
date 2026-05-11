import React, { useState } from 'react';
import {Link, useNavigate} from 'react-router-dom';

const SignUp = () => {
    const navigate = useNavigate();
    const [form_data, setForm_Data] = useState({
        name: '', email: '', password: ''
    });
    const handle_Change = (e) => {
        setForm_Data({...form_data, [e.target.name] : [e.target.value]})
    };
    const Form_Submit = (e) => {
        e.preventDefault();
        if(form_data.name === '' && form_data.email === '' && form_data.password === '') {
            alert("An error occurred! you have to enter all these fields.");
            return;
        }
        else {
            navigate('/login');
        }
    }
  return (
    <div className='flex justify-center items-center bg-gray-400 h-200'>
        <div className='bg-white p-8 rounded-2xl shadow-md w-100 mt-5'>
            <h2 className='text-2xl text-center font-bold uppercase mb-6 underline'> SignUp - Foodie </h2>
            <form onSubmit = {Form_Submit}>
                <label htmlFor="name" className='font-bold text-xl'> Name <span className='text-red-600 font-bold'> * </span> </label> <br />
                <input type="text" id='name'  name='name' value={form_data.name}
                    onChange={handle_Change} placeholder='Enter your name...' 
                    className='border rounded-lg p-2 w-full mt-2' /> <br /> <br />

                <label htmlFor="email" className='font-bold text-xl'> Email <span className='text-red-600 font-bold'> * </span> </label> <br />
                <input type="email" id='email'  name='email' value={form_data.email}
                    onChange={handle_Change} placeholder='Enter your email address..' 
                    className='border rounded-lg p-2 w-full mt-2' /> <br /> <br />

                <label htmlFor="pwd" className='font-bold text-xl'> Password <span className='text-red-600 font-bold'> * </span> </label> <br />
                <input type="password" id='pwd' name='password' value={form_data.password} 
                    onChange={handle_Change} placeholder='Enter your password..' 
                    className='border rounded-lg p-2 w-full mt-2' /> <br /> <br />

                <button type='submit' className='bg-orange-500 text-white font-semibold rounded-lg py-2 w-30
                    hover:bg-orange-700 hover:font-bold transition duration-300 cursor-pointer
                    text-xl ml-25 mt-3'> SignUp </button> <br /> <br />
                
                <span className='text-blue-600 font-semibold text-[20px]'> If have an account? Click on 
                    <Link to="/login" className='text-blue-900 hover:active:text-red-600
                    hover:active:underline'> Login </Link> 
                </span>
            </form>
        </div>
    </div>
  )
}
export default SignUp;