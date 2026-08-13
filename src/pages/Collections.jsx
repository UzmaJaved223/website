import React from 'react'
import products from './AllProducts'
import All from './All'



const Collections = () => {
   

    return (
        <div id='cards' className='w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 bg-warmpink justify-items-center pt-5 pb-5'>
            
            {products.map((product) => {
                return <div key={product.id}>
                    <All id={product.id} name={product.name} fabric={product.fabric} price={product.price} image={product.image} />
                </div>
            })}
        </div>
    )
}

export default Collections
