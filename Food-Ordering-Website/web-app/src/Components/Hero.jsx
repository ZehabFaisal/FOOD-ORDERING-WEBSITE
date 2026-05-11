import React from 'react'
import Hero1 from '../assets/Hero1-img.png'
import Hero2 from '../assets/Hero2-img.png'
import Hero3 from '../assets/Hero3-img.png'

const Hero = () => {
  return (
    <div className='hero h-screen flex flex-col items-center'>
      <div className='flex justify-between items-center w-full gap-4 max-w-screen mt-30'>
        <div className='flex'>
          <img src={Hero1} alt="" className='w-[630px] h-[580px] object-cover mt-8 -ml-12 rounded-[50%] border-8
            border-white' />
          <img src={Hero2} alt="" className='w-[430px] h-[430px] object-cover mt-46 -ml-8 rounded-[50%] border-8
            border-white' />
          <img src={Hero3} alt="" className='w-[320px] h-[320px] object-cover mt-65 -ml-12 rounded-[50%] border-8
            border-white' />
        </div>

        <div className='max-w-1/2 mt-12'>
          <h1 className='text-white text-6xl font-bold leading-tight -mt-80 underline'> Delicious Meal </h1>
          <p className='text-lg font-bold mt-4 text-white'> From everybody delicacies to delicious meal, 
            redefine your taste with meals that's as bold and unique as you are. </p>
        </div>
        
      </div>
    </div>
  )
}

export default Hero;