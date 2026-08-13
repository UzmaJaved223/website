import React from 'react'
import { Link } from 'react-router-dom'
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaPinterestP } from "react-icons/fa";
import { IoArrowForward } from "react-icons/io5";
import { AiOutlineCopyright } from "react-icons/ai";

const Footer = () => {
    return (
        <div className='flex flex-col md:flex-row md:justify-around p-5 md:p-10 text-darkGreen font-playfair font-bold bg-background w-full '>
             <div className='font-dancing-script font-bold flex flex-col gap-1 md:gap-3 items-center md:items-start order-1 text-center md:text-left'>
                <h1 className='text-base sm:text-1xl md:text-2xl lg:text-4xl font-bold'>LUMORA</h1>
                <span className='text-base sm:text-xl md:text-2xl lg:text-3xl font-bold '>"Fashion fades.
                    Style remains."</span>

                   <Link to='/collections'>
                   <button className='flex  justify-center items-center text-xs md:text-base gap-1 md:gap-3  bg-darkGreen text-cream w-fit px-1 md:px-3 py-1 cursor-pointer rounded-full  mx-auto md:mx-0 hover:scale-95'>Explore<IoArrowForward /></button>
                   </Link> 

            </div>
            <div className='flex flex-row justify-around order-2 md:contents'>
            <div className='flex flex-col text-[12px] md:text-base whitespace-nowrap md:order-1'>
                <Link to='/'>Home</Link>
                <Link to='/about'>About</Link>
                <Link to='/collections'>Galleries</Link>
                <Link to='//experience'>The Experience</Link>
                <Link to='/education'>Education</Link>
                <Link to='/contact'>Contact</Link>
                <hr className='w-15' />
                <span>Read the <Link to='/blog' className='font-dancing-script text-2xl'>Blog</Link></span>
            </div>
            <div className='flex flex-col gap-2 items-center md:order-3'>
                <div>
                    <Link className='font-dancing-script text-base md:text-2xl' to='/register'>Sign up </Link><span className='text-[10px] md:text-base' >for News Letter</span>
                </div>

                <hr className='w-20' />
                <div className='flex flex-row gap-2 md:gap-5'>
                    <div className="p-2 rounded-full bg-lightGreen cursor-pointer active:scale-95">
                        <FaFacebookF />
                    </div>

                    <div className="p-2 rounded-full bg-lightGreen cursor-pointer active:scale-95">
                        <FaInstagram />
                    </div>

                    <div className="p-2 rounded-full bg-lightGreen cursor-pointer active:scale-95">
                        <FaTwitter />
                    </div>

                    <div className="p-2 rounded-full bg-lightGreen cursor-pointer active:scale-95">
                        <FaPinterestP />
                    </div>
                </div>
                <hr className='w-20' />
                <span className='flex text-[10px] sm:text-base'>lumora<AiOutlineCopyright />claude220.com</span>
            </div>
        </div>
           </div>

    )
}

export default Footer