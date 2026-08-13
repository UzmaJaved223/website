import React from 'react'
import hero from '../assets/hero.png'
import { IoArrowForward } from "react-icons/io5";
import { MdOutlineLocalShipping } from "react-icons/md";
import { AiOutlineSafetyCertificate } from "react-icons/ai";
import { LuRefreshCw } from "react-icons/lu";


const Hero = () => {
  return (
    <div className='relative text-darkGreen w-full'>
      <img src={hero} alt="Hero" className='w-full h-[clamp(300px,50vw,650px)] object-cover' />
      <div className='absolute flex flex-col top-2 md:top-10 lg:top-20 left-10 sm:left-20 lg:left-30 w-[clamp(150px,50vw,400px)]'>
        <p className='font-playfair text-[clamp(8px,2.5vw,15px)] whitespace-nowrap'>New Season Collection</p>
        <div className='text-[clamp(16px,5vw,45px)] font-bold font-dancing-script'>
          <h1 className='whitespace-nowrap'>Live Beautifully.</h1>
          <h1 className='text-warmpink whitespace-nowrap'>Shop Effortlessly.</h1>
        </div>

        <p className='font-playfair text-[clamp(8px,3vw,16px)]'>Discover elegant, high quality pieces designed to elevate your everyday look.</p>
        
        <button className='group overflow-hidden bg-darkGreen text-background w-fit px-1 sm:px-4 sm:py-2 py-1 rounded-full border border-darkGreen shadow-inner cursor-pointer transition duration-1000 hover:scale-105 font-dancing-script font-bold mt-2'>
          <span className='absolute inset-y-0 left-0 w-0 bg-background transition-all duration-1000 ease-in-out group-hover:w-full'></span>
          <span className="flex items-center justify-center gap-1 sm:gap-2 md:gap-3 lg:gap-5 relative z-10 group-hover:text-darkGreen transition-colors duration-500  text-[clamp(8px,1.5vw,16px)] ">Shop Now <IoArrowForward /></span>
        </button>
        <div className='flex flex-nowrap gap-2 sm:gap-8 mt-5 text-[clamp(8px,1vw,12px)] mb-5'>
          <div className='flex flex-col whitespace-nowrap items-center'>
            <MdOutlineLocalShipping className='bg-green rounded-full p-1.5 text-[28px] mb-3'/>
            <p className=' font-bold '>Free Shipping</p>
            <p className='font-playfair'>On order over $50</p>
          </div>
          <div className='flex flex-col whitespace-nowrap items-center'>
            <AiOutlineSafetyCertificate className='bg-cream rounded-full p-1.5 text-[28px] mb-3'/>
            <p className='font-bold'>Secure Payment</p>
            <p className='font-playfair'>100% Protected</p>
          </div>
          <div className='flex flex-col whitespace-nowrap items-center'>
            <LuRefreshCw className='bg-pink rounded-full p-1.5 text-[28px] mb-3'/>
            <p className='font-bold'>Easy Return</p>
            <p className='font-playfair'>30 days return</p>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Hero
