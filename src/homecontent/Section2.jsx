import React from 'react'
import offerImage from '../assets/offerImage.png'

const Section2 = () => {
    return (
        <div className='h-40 sm:h-70 md:h-80 lg:h-90 w-full mt-10 mb-10 relative text-darkGreen'>
            <img src={offerImage} alt="" className='w-full h-full object-cover' />
            <div className='absolute top-5 sm:top-10 left-[35%] sm:left-[50%] w-50 sm:w-80 flex flex-col sm:gap-2'>
                <span className='font-playfair text-[10px] sm:text-[14px] lg:text-base'>Limited Time Offer</span>
                <h1 className='text-[14px] sm:text-2xl lg:text-3xl font-dancing-script font-bold text-pink'>25% Off All Fashion Favourites-Limited Time</h1>
                <span className='font-playfair text-[12px] sm:text-[14px]  lg:text-base'>Discover timeless styles made just for you. Refresh your wardrobe with effortless elegance.</span>
                <button className='bg-pink w-fit text-cream sm:px-3 sm:py-1 rounded-full font-bold font-playfair text-[10px] px-1 sm:text-[14px] md:text-xl hover:scale-85 cursor-pointer hover:bg-darkGreen'>Buy Now</button>
            </div>
        </div>
    )
}

export default Section2

