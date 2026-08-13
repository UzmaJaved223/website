import React, { useContext } from 'react'
import { IoBagOutline } from "react-icons/io5";
import { cartContext } from "../components/Context/CartContext.jsx";
import { Link } from 'react-router-dom';

const ProductCard = ({ id, name, material, price, image }) => {
  const { addItemsToCart } = useContext(cartContext);


  return (
    <Link to={`/detail/${id}`}>
    <div className='flex flex-col shrink-0 mt-2 bg-cream rounded-xl w-42 sm:w-52 md:w-62 lg:w-72 h-full items-center cursor-pointer scale-95 shadow-[0_0_15px_rgba(105,102,80,1)] transition-all duration-300 hover:scale-90'>
                <img src={image} alt="" className=' h-40 sm:h-50 md:h-60 lg:h-70 w-full rounded-t-xl' />
                <p className='font-bold text-[10px] sm:text-[12px] md:text-[14px] lg:text-base'>{name}</p>
                <p className='text-gray-400 text-[10px] sm:text-[12px] md:text-[14px] lg:text-base'>{material}</p>
                <p className='font-bold text-[10px] sm:text-[12px] md:text-[14px] lg:text-base'>{price}</p>
                <button onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            addItemsToCart({ id, name, material, price, image });
          }} className='flex items-center gap-2 bg-darkGreen text-background py-1 px-3 rounded-full hover:bg-green hover:text-darkGreen hover:cursor-pointer text-[10px] sm:text-[12px] md:text-[14px] lg:text-base'><span>Add to Bag </span><span><IoBagOutline /></span></button>
            </div >
            </Link>
            
  )
}

export default ProductCard

