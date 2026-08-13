import React from 'react'
import about from '../assets/about.png'
import { IoArrowForward } from "react-icons/io5";
import { Link } from 'react-router-dom'


const About = () => {
    return (

        <div className='relative text-darkGreen mt-5'>
            <div className='relative'>
                <img src={about} alt="" className='w-full h-[clamp(200px,50vw,500px)] object-cover' />
                <div className='absolute top-5 sm:top-10 md:top-20 left-[18%] sm:left-[30%] w-[75%] sm:w-[60%] md:w-[45%] lg:w-[35%]'>
                    <h1 className='font-dancing-script text-[clamp(14px,4vw,26px)] leading-tight'>Fashion is about passion, not just clothes</h1>
                    <h1 className='font-dancing-script text-[clamp(14px,4vw,28px)] leading-tight mt-1 text-pink'>Life is short for making reasons. Want to be different, try something different.</h1>
                    <h1 className='font-dancing-script text-[clamp(14px,4vw,26px)] leading-tight mt-1'>Color your days .Make your story</h1>

                    <Link to='/collections'>
                        <button className='flex justify-center items-center gap-3 bg-darkGreen text-cream w-fit px-2 sm:px-3 py-1 cursor-pointer rounded-full hover:scale-95 font-dancing-script mt-3 sm:mt-5  text-[clamp(10px,2vw,16px)]'>Explore<IoArrowForward /></button>
                    </Link>
                </div>


            </div>
            <div className='w-full bg-warmGreen mt-5 py-8 sm:py-10 flex flex-col justify-center items-center gap-5'>
                <h1 className='font-dancing-script text-2xl sm:text-3xl md:text-4xl font-bold text-cream'>Our Values</h1>
                <div className='w-[90%] flex flex-col md:flex-row gap-6 md:gap-10 items-center justify-center md:items-stretch'>
                    <div className='group relative bg-pink w-full max-w-xs md:w-75 min-h-45 rounded-2xl p-3 flex flex-col justify-center items-center'>
                        <h1 className='absolute font-dancing-script font-bold text-xl sm:text-2xl text-center px-3 group-hover:opacity-0'>Our Vision</h1>
                        <p className='font-playfair text-sm sm:text-base text-center opacity-0 translate-y-5 transition-all duration-700 group-hover:opacity-100 group-hover:translate-y-0'>At Lumora, we believe fashion is more than what you wear—it's how you express who you are. Every collection is thoughtfully designed to bring together timeless elegance, modern trends, and everyday comfort.</p>
                    </div>
                    <div className='group relative bg-pink w-full max-w-xs md:w-75 min-h-45 rounded-2xl p-3 flex flex-col justify-center items-center'>
                        <h1 className='absolute font-dancing-script font-bold text-xl sm:text-2xl text-center px-3 group-hover:opacity-0'>Our Mission</h1>
                        <p className='font-playfair text-sm sm:text-base text-center opacity-0 translate-y-5 transition-all duration-700 group-hover:opacity-100 group-hover:translate-y-0'>Our mission is to make premium fashion accessible. From carefully selected fabrics to refined, every detail reflects our commitment to creating clothing that empowers women to embrace their unique style with confidence.</p>
                    </div>
                    <div className='group relative bg-pink w-full max-w-xs md:w-75 min-h-45 rounded-2xl p-3 flex flex-col justify-center items-center'>
                        <h1 className='absolute font-dancing-script font-bold text-xl sm:text-2xl text-center px-3 group-hover:opacity-0'>Why Choose Lumora?</h1>
                        <p className='font-playfair text-sm sm:text-base text-center opacity-0 translate-y-5 transition-all duration-700 group-hover:opacity-100 group-hover:translate-y-0'>With elegant designs, exceptional quality, secure shopping, and reliable customer service, Lumora ensures that every purchase feels special. Our goal is to inspire confidence and make every customer feel their absolute.</p>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default About
