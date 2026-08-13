import React from 'react'
import FootwearCards from './FootwearCards'
import girlsFootwearProducts from './FootwearProducts'

const Footwear = () => {
  return (
    <div id='cards' className='w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 bg-warmpink justify-items-center pt-5 pb-5'>
                {girlsFootwearProducts.map((product) => {
                    return <div key={product.id}>
                        <FootwearCards id={product.id} name={product.name} fabric={product.fabric} price={product.price} image={product.image} />
                    </div>
                })}
            </div> 
  )
}

export default Footwear
