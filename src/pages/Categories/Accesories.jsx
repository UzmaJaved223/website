import React from 'react'
import accessoriesProducts from './AccessoriesProducts'
import AccessoriesCards from './AccessoriesCards'

const Accesories = () => {
    return (
        <div id='cards' className='w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 bg-warmpink justify-items-center pt-5 pb-5'>
            {accessoriesProducts.map((product) => {
                return <div key={product.id}>
                    <AccessoriesCards id={product.id} name={product.name} fabric={product.fabric} price={product.price} image={product.image} />
                </div>
            })}
        </div>
    )
}

export default Accesories
