import React from 'react'
import Hero from '../Components/Hero';
import ProductList from '../Components/ProductList';
import Contact from '../Components/Contact';
const HomePage = () => {
  return (
    <div id='home'>
      <Hero />
      <ProductList />
      <Contact />
    </div>
  )
}

export default HomePage;