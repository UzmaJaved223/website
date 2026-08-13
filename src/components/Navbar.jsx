import React, { useContext, useState } from 'react'
import { IoSearch, IoClose } from "react-icons/io5";
import { RiShoppingBagLine } from "react-icons/ri";
import { MdOutlineAccountCircle } from "react-icons/md";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import rose from "../assets/rose.png"
import { Link } from 'react-router-dom'
import { cartContext } from "./Context/CartContext.jsx";



const Navbar = () => {
    const { cartItems } = useContext(cartContext);
    const [searchOpen, setSearchOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const totalItems = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    

    return (
        <div>
            <div className='flex justify-between top-0 items-center bg-background  w-full px-3 sm:px-6 lg:px-10 py-5 lg:py-7'>
                <div className='flex gap-1.5 sm:gap-2 items-center text-darkGreen font-dancing-script font-bold text-xl sm:text-2xl'>
                    <img src={rose} className='h-7 w-7 sm:h-10 sm:w-10' alt="" />
                    <h1>LUMORA</h1>
                </div>
                <div className='hidden lg:block'>
                    <div className='flex gap-10 text-darkGreen font-medium text-xl font-dancing-script'>
                        <Link to='/'>Shop</Link>
                        <Link to='/collections'>Collections</Link>
                        <Link to='/new'>New Arrivals</Link>
                        <Link to='/deals'>Deals</Link>
                        <Link to='/about'>About</Link>
                    </div>
                </div>
                <div className='flex gap-3 sm:gap-5 lg:gap-10 text-xl sm:text-2xl text-darkGreen items-center'>
                    <button
                        onClick={() => setMenuOpen(prev => !prev)}
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={menuOpen}
                        className='lg:hidden cursor-pointer'
                    >
                        {menuOpen ? <IoClose className='text-2xl' /> : <HiOutlineMenuAlt3 className='text-2xl' />}
                    </button>
                    

                    {searchOpen? (
                        <div className="bg-warmCream flex items-center px-1 h-9 sm:h-10 w-[clamp(7rem,38vw,4rem)] font-playfair text-base rounded-full">
                            <input
                                type="text"
                                placeholder="Search..."
                                className="w-full h-full px-2 outline-none bg-transparent min-w-0"
                            />
                            <IoSearch  className="cursor-pointer text-3xl" onClick={() => setSearchOpen(prev => !prev)}/>

                        </div>
                    ): <IoSearch
                        className="cursor-pointer"
                        onClick={() => 
                            {setSearchOpen(prev => !prev)
                            }}
                    />
                    
                    }
                    <Link to='/register'>
                        <MdOutlineAccountCircle className='cursor-pointer hidden sm:block' />
                    </Link>
                    <Link to='/cart'>
                        <div className="relative">
                            <RiShoppingBagLine className="text-2xl" />
                            {totalItems > 0 && (
                                <span className="absolute -top-2 -right-2 bg-darkGreen text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                                    {totalItems}

                                </span>
                            )}
                        </div>
                    </Link>
                </div>
            </div>

            <div
                className={`lg:hidden overflow-hidden bg-background transition-all duration-300 ease-in-out ${menuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}
            >
                <div className='flex flex-col gap-4 sm:gap-5 px-5 sm:px-6 pb:5 sm:pb-6 pt-1 text-darkGreen font-medium text-base sm:text-lg font-dancing-script border-t border-border'>
                    <Link to='/'>Shop</Link>
                    <Link to='/collections'>Collections</Link>
                    <Link to='/new'>New Arrivals</Link>
                    <Link to='/deals'>Deals</Link>
                    <Link to='/about'>About</Link>
                </div>
            </div>
        </div>
    )
}

export default Navbar

