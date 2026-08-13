import React, { useContext } from 'react'
import { useParams, Link } from 'react-router-dom';
import products from './AllProducts';
import {cartContext} from '../components/Context/CartContext';

const Detail = () => {
    const { id } = useParams();
    const product = products.find(p => p.id === Number(id));
    const { addItemsToCart } = useContext(cartContext);

    return (
        <div className='w-[90%] max-w-4xl mx-auto flex flex-col md:flex-row gap-8 bg-lightCream p-6 rounded-xl font-playfair text-darkGreen mt-5 mb-5 shadow-[0_0_15px_rgba(105,102,80,1)]'>
            <div className='w-full md:w-1/2'>
                <img src={product.image} alt={product.name} className='w-full h-100 object-cover rounded-lg' />
            </div>
            <div className='w-full md:w-1/2 flex flex-col gap-3'>
                <Link to="/collections" className='text-sm underline self-start'>&larr; Back to shop</Link>
                <h1 className='text-2xl md:text-3xl font-bold font-dancing-script'>{product.name}</h1>
                <p className='text-sm text-gray-500'>{product.material}</p>
                <p className='text-xl font-semibold'>{product.price}</p>
                <p className='text-sm leading-relaxed mt-2'>{product.description}</p>
                <button onClick={() => {addItemsToCart(product)}}  className='mt-4 bg-darkGreen text-warmCream px-6 py-2 rounded-full w-fit hover:opacity-90 transition-opacity cursor-pointer'>
                    Add to Cart
                </button>
            </div>
        </div>
    )
}

export default Detail