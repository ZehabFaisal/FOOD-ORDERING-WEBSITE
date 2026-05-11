import React, {useContext } from 'react';
import {ShopContext} from './ShopContext';

const ProductList = () => {
  const {products, Add_To_Cart} = useContext(ShopContext);
  return (
    <div className='max-w-7xl mx-auto text-center mt-30 px-6'>
      <h2 className='text-3xl text-gray-800 font-semibold mb-8' id='dishes'> Our Awesome Dishes </h2>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
        {
          products.map((p) => {
            return (
              <div key={p._id} className='text-white border border-gray-200 rounded-lg p-4 shadow-md 
                transition-transform duration-200 hover:-translate-y-1'>
                <img src={p.image} alt={p.name} className='object-contain w-full h-64 rounded-lg scale-90 
                  hover:scale-100 cursor-pointer transition-transform duration-200' />
        
                <div className='mt-4'>
                  <h4 className='text-lg text-gray-900 font-semibold'> {p.name} </h4>
                  <p className='text-gray-600'> {p.price} </p>
                </div>

                <button className='w-full bg-amber-600 mt-2 py-2 rounded-md text-lg text-white
                  hover:bg-amber-700 transition duration-300 cursor-pointer hover:font-bold'
                  onClick={() => Add_To_Cart(p)}> Add To Cart </button>
              </div>
            )
          })
        }
      </div>

    </div>
  ) 
}
export default ProductList;