import React, { useContext } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom';
import {cartContext} from '../../components/Context/CartContext';
import girlsFootwearProducts from './FootwearProducts';

const FootwearProductsDetail = () => {
 const { id } = useParams();
    const products = girlsFootwearProducts.find(p => p.id === Number(id));
    const { addItemsToCart } = useContext(cartContext);
   const navigate = useNavigate();
    return ( 
        <div className='w-[90%] max-w-4xl mx-auto flex flex-col md:flex-row gap-8 bg-lightCream p-6 rounded-xl font-playfair text-darkGreen mt-5 mb-5 shadow-[0_0_15px_rgba(105,102,80,1)]'>
            <div className='w-full md:w-1/2'>
                <img src={products.image} alt={products.name} className='w-full h-100 object-cover rounded-lg' />
            </div>
            <div className='w-full md:w-1/2 flex flex-col gap-3'>
                <button onClick={() => navigate(-1)} className='text-sm underline self-start cursor-pointer'>&larr; Back to shop</button> 
                <h1 className='text-2xl md:text-3xl font-bold font-dancing-script'>{products.name}</h1>
                <p className='text-sm text-gray-500'>{products.material}</p>
                <p className='text-xl font-semibold'>{products.price}</p>
                <p className='text-sm leading-relaxed mt-2'>{products.description}</p>
                <button onClick={() => {
                    addItemsToCart(products)
                    }}  className='mt-4 bg-darkGreen text-warmCream px-6 py-2 rounded-full w-fit hover:opacity-90 transition-opacity cursor-pointer'>
                    Add to Cart
                </button>
            </div>
        </div>
    )
}

export default FootwearProductsDetail
