import React, { useState, createContext, useEffect } from 'react';
import { Products_Data } from '../assets/assets';
import { toast } from 'react-toastify';

export const ShopContext = createContext();

const ShopContextProvider = ({ children }) => {
  const [products, setProducts] = useState(Products_Data);
  const [cart, setCart] = useState([]);
  const [quantity, setQuantity] = useState(0);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const totalValue = cart.reduce((acc, item) => {
      const price = parseFloat(item.price);
      if (isNaN(price)) return acc;
      return acc + price * item.amount;
    }, 0);
    
    setTotal(totalValue);
  }, [cart]);

  useEffect(() => {
    const totalAmount = cart.reduce((acc, item) => acc + item.amount, 0);
    setQuantity(totalAmount);
  }, [cart]);

  const Add_To_Cart = (product) => {
    const existingItem = cart.find((item) => item._id === product._id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item._id === product._id
            ? { ...item, amount: item.amount + 1 }
            : item
        )
      );
    } 
    else {
      setCart([...cart, { ...product, amount: 1 }]);
      toast.success('Product added to cart successfully!');
    }
  };

  const Remove_Cart = (_id) => {
    setCart(cart.filter((item) => item._id !== _id));
    toast.error('Product removed from cart');
  };

  const Clear_Cart = () => {
    setCart([]);
    toast.info('Cart is now empty!');
  };

  const increaseQuantity = (_id) => {
    setCart(
      cart.map((item) =>
        item._id === _id ? { ...item, amount: item.amount + 1 } : item
      )
    );
  };

  const decreaseQuantity = (_id) => {
    setCart(
      cart.map((item) =>
          item._id === _id ? { ...item, amount: item.amount - 1 } : item
        )
        .filter((item) => item.amount > 0)
    );
  };

  return (
    <ShopContext.Provider
      value={{ products,
        cart,
        Add_To_Cart, Remove_Cart, increaseQuantity, decreaseQuantity, Clear_Cart, quantity, total }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;