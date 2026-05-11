import React, { useContext } from 'react';
import { ShopContext } from './ShopContext';
import { FiTrash2 } from 'react-icons/fi';
import { IoMdAdd, IoMdRemove } from 'react-icons/io';
import { Link, useNavigate } from 'react-router-dom';

const Cart = () => {
  const {cart, Remove_Cart, increaseQuantity, decreaseQuantity, Clear_Cart, 
    quantity, total} = useContext(ShopContext);
    const navigate = useNavigate();

    const handle_Checkout = () => {
      const loggedIn = localStorage.getItem("isLoggedIn") === "true";
      if (!loggedIn) {
        alert("Please login to continue the checkout");
        navigate("/login");
        return;
      }

      if (cart.length === 0) {
        alert("Error! the cart is empty now...");
        return;
      }
      alert("Congratulations! Checkout is successfully now...");
      navigate("/checkout");
    }

  return (
    <div className="min-h-screen bg-[url('./assets/Cart-bg-img.jpg')] bg-no-repeat bg-cover bg-white
      text-gray-800 mt-20">

      <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
        <div className="md:col-span-2">
          <div className="flex items-center justify-between border-b pb-3 mb-4">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-semibold"> Shopping Cart </h1>
              <span className="text-lg ml-10 text-gray-600"> Items: ({quantity}) </span>
            </div>

            <button onClick={Clear_Cart} className="text-red-500 hover:text-red-600 cursor-pointer"
              title="Clear Cart" > <FiTrash2 size={22} />
            </button>
          </div>

          <div className="grid grid-cols-4 font-semibold border-b pb-2 mb-4 text-gray-700">
            <span> Product </span>
            <span className="text-center"> Quantity </span>
            <span className="text-center"> Price </span>
            <span className="text-right"> Total </span>
          </div>

          <div className="space-y-6">
            {
              cart && cart.length > 0 ? (
               cart.map((item) => {
                const { _id, name, price, amount, image } = item;
                return (
                  <div key={_id} className="grid grid-cols-4 items-center border-b pb-4 gap-4" >
                    <div className="flex items-center gap-3">
                      <img src={image} alt={name} className="w-16 h-16 object-cover rounded-lg items-center" />
                      <div>
                        <h3 className="font-medium"> {name} </h3>
                        <button
                          onClick={() => Remove_Cart(_id)}
                          className="text-red-500 text-sm hover:font-bold flex items-center gap-1 mt-1
                            cursor-pointer"
                        >
                          <FiTrash2 size={15} /> Remove
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-center gap-3">
                      <button onClick={() => decreaseQuantity(_id)} className="border rounded-full p-1 
                        hover:bg-gray-100 cursor-pointer"> <IoMdRemove />
                      </button>

                      <span className="font-medium"> {amount} </span>
                      <button onClick={() => increaseQuantity(_id)} className="border rounded-full p-1
                        hover:bg-gray-100 cursor-pointer"> <IoMdAdd />
                      </button>
                    </div>

                    <p className="text-center font-medium"> ${price.toFixed(2)} </p>
                    <p className="text-right font-semibold"> ${(price * amount).toFixed(2)} </p>
                  </div>
                );
            })
            ) : 
            (
              <div className="text-center py-16">
                <p className="text-red-500 font-bold text-xl mb-10">Your cart is empty!</p>
                <Link to="/" className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg
                  hover:bg-blue-700 hover:font-bold transition"> Continue Shopping
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="border p-5 rounded-lg shadow-sm bg-gray-50 h-85 ml-8">
          <h2 className="text-2xl text-center underline font-semibold mb-4"> Cart Summary </h2>

          <div className="flex justify-between mb-2">
            <span> Items: </span>
            <span className="font-medium"> {quantity} </span>
          </div>

          <div className="flex justify-between mb-2">
            <span> Subtotal: </span>
            <span className="font-medium">${total?.toFixed(2) || '0.00'}</span>
          </div>

          <div className="flex justify-between mb-4">
            <span> Shipping: </span>
            <span className="text-green-600 font-medium"> Free </span>
          </div>

          <div className="flex justify-between border-t pt-3 font-semibold text-lg mb-4">
            <span> Total Cost: </span>
            <span className="text-green-600">${total?.toFixed(2) || '0.00'} </span>
          </div>

          <button onClick={handle_Checkout} className="w-fit px-6 ml-5 mt-4 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 
            transition font-semibold cursor-pointer">
            PROCEED TO CHECKOUT
          </button>
        </div>
      </div>
      
      {
        cart && cart.length > 0 && (
          <div className="max-w-6xl mx-auto px-6 pb-6">
            <Link to="/" className="inline-block bg-amber-700 rounded-lg text-white px-6 py-2 
              hover:bg-amber-600 transition font-semibold ml-[280px] mt-1"> Continue Shopping
            </Link>
          </div> 
        )
      }
    </div>
  );
};

export default Cart;