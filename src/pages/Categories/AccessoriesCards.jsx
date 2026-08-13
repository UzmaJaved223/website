import React, { useContext } from 'react'
import { Link } from 'react-router-dom';
import { cartContext } from "../../components/Context/CartContext";
import { IoBagOutline } from 'react-icons/io5';
import AccesoriesProductDetail from './AccesoriesProductDetail';

const AccessoriesCards = ({ id, name, fabric, price, image }) => {
    const { addItemsToCart } = useContext(cartContext);
    
  return (
    <Link to={`/AccesoriesProductDetail/${id}`}>
      <div className='flex flex-col shrink-0 mt-2 bg-warmCream font-playfair rounded-xl w-70 md:w-62 lg:w-72 h-full items-center cursor-pointer scale-95 shadow-[0_0_15px_rgba(105,102,80,1)] transition-all duration-300 hover:scale-90'>
        <img src={image} alt="" className=' h-60 lg:h-70 w-full rounded-t-xl' />
        <p className='font-bold font-playfair text-darkGreen'>{name}</p>
        <p className='text-gray-400  text-[8px] sm:text-[10px] md:text-[12px] lg:text-[14px]'>{fabric}</p>
        <p className='font-Cormorant font-bold text-darkGreen'>{price}</p>
        <button onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          addItemsToCart({ id, name, fabric, price, image })
        }} className='flex items-center gap-2 bg-darkGreen text-background py-1 px-3 rounded-full hover:bg-green hover:text-darkGreen hover:cursor-pointer text-[10px] sm:text-[12px] md:text-[14px]'><span>Add to Bag </span><span><IoBagOutline /></span></button>
      </div >
    </Link>
  )
}

export default AccessoriesCards
