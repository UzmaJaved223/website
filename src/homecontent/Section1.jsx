import React from 'react'
import ProductCard from './ProductCard.jsx';
import Detail from '../pages/Detail.jsx';
import products from './Products.jsx';


const Main = () => {

    return (
        <div className='w-[90%] flex flex-col justify-center items-center bg-lightCream p-3 rounded-xl font-playfair text-darkGreen sm:55 shadow-[0_0_15px_rgba(105,102,80,1)]'>
            <h2 className='text-[13px] sm:text-[16px] md:text-xl lg:text-2xl font-dancing-script font-bold'>Our Products</h2>
            <h1 className='font-bold font-dancing-script text-[16px] sm:text-xl md:text-2xl lg:text-3xl'>Our Top Seller Products</h1>
            <div id='cards' className='w-full flex flex-nowrap gap-4 overflow-x-auto overflow-y-hidden scroll-smooth items-stretch py-2 '>
                {products.map((product) => {
                    return <div key={product.id}>
                        <ProductCard id={product.id} name={product.name} material={product.material} price={product.price} image={product.image} />
                    </div>
                })}
            </div>
            {/* <div className='flex flex-nowrap text-[10px] gap-1 sm:gap-5 font-dancing-script justify-center w-full mt-5 sm:text-[12px] md:text-[14px] lg:text-base'>
                <button className='cursor-pointer hover:scale-120 font-bold active:bg-darkGreen active:text-warmCream px-2 py-1 rounded-full'>All</button>
                <button className='cursor-pointer hover:scale-120 font-bold active:bg-darkGreen active:text-warmCream px-2 py-1 rounded-full'>Women</button>
                <button className='cursor-pointer hover:scale-120 font-bold active:bg-darkGreen active:text-warmCream px-2 py-1 rounded-full'>Men</button>
                <button className='cursor-pointer hover:scale-120 font-bold active:bg-darkGreen active:text-warmCream px-2 py-1 rounded-full'>Kids</button>
                <button className='cursor-pointer hover:scale-120 font-bold active:bg-darkGreen active:text-warmCream px-2 py-1 rounded-full'>Accesories</button>
                <button className='cursor-pointer hover:scale-120 font-bold active:bg-darkGreen active:text-warmCream px-2 py-1 rounded-full'>FootWear</button>
            </div> */}
        </div>
    )
}

export default Main
