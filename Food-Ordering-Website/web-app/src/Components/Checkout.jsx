import React from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Checkout = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-700 via-orange-300 to-orange-500 
      flex justify-center items-center px-4">
      <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-xl text-center
        border border-orange-100 mt-30">

        <div className="flex justify-center mb-6">
          <FaCheckCircle className="text-green-500 text-7xl animate-bounce" />
        </div>

        <h1 className="text-4xl font-extrabold text-gray-800 mb-4"> Order Placed Successfully! </h1>

        <p className="text-gray-600 text-lg leading-relaxed mb-8">
          Thank you for ordering from 
          <span className="text-orange-600 font-bold"> Foodie </span>.
          <br />
          Your delicious meal is now being prepared and will arrive shortly.
        </p>

        <div className="bg-orange-50 rounded-2xl p-6 shadow-inner mb-8">
          <div className="flex justify-between mb-3 text-lg">
            <span className="font-semibold text-gray-700"> Order Status: </span>
            <span className="text-green-600 font-bold"> Confirmed </span>
          </div>

          <div className="flex justify-between mb-3 text-lg">
            <span className="font-semibold text-gray-700"> Delivery Time: </span>
            <span className="text-orange-600 font-bold"> 25 - 30 mins </span>
          </div>

          <div className="flex justify-between text-lg">
            <span className="font-semibold text-gray-700"> Payment: </span>
            <span className="text-blue-600 font-bold"> Cash on Delivery </span>
          </div>
        </div>

        <div className="flex justify-center gap-5 flex-wrap">
          <Link to="/"> <button className="bg-orange-500 text-white px-6 py-3 rounded-xl 
              font-semibold hover:bg-orange-700 transition duration-300 cursor-pointer shadow-md">
              Back to Home </button>
          </Link>

          <Link to="/cart"> <button className="bg-gray-800 text-white px-6 py-3 rounded-xl 
              font-semibold hover:bg-black transition duration-300 cursor-pointer shadow-md">
              View Cart </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Checkout;