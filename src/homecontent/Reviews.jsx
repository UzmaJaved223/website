import React from 'react'

const Reviews = ({ customer }) => {
  return (
    <div className='flex gap-2 sm:gap-5 items-center'>
      <div className='font-dancing-script text-sm font-bold bg-warmCream rounded-xl flex flex-col items-center'>
        <div className='h-32 w-20 md:h-41 md:w-30'>
          <img
          src={customer.image}
          alt={customer.name}
          className='h-full w-full rounded-t-xl object-cover'
        />
        </div>
        

        <h1 className='text-[10px] sm:text-[12px] md:text-[14px] lg:text-sm whitespace-nowrap'>{customer.name}</h1>
        <h1 className='text-[10px] sm:text-[12px] md:text-[14px] lg:text-sm whitespace-nowrap'>{customer.profession}</h1>
      </div>

      <div className='w-50 md:w-100 px-5 py-2 text-[10px] md:text-base bg-warmCream rounded-xl h-40 md:h-52'>
        <p>
          ⭐⭐⭐⭐⭐
          <span className='ml-2 font-serif text-[10px] md:text-sm'>
            {customer.rating}
          </span>
        </p>

        <span>"{customer.review}"</span>
      </div>
    </div>
  )
}

export default Reviews