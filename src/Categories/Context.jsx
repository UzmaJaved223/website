import React from 'react'
import { Link } from 'react-router-dom'

const Context = (props) => {
  return (
    <div>
      <Link to ={props.path}>
                <div className='flex items-center flex-col aspect-square justify-center mt-5'>
                    <img src={props.image} alt="" className='w-[clamp(48px,17vw,160px)] aspect-square rounded-full object-cover cursor-pointer shadow-[0_0_15px_rgba(105,102,80,1)] hover:scale-95 transition-transform' />
                    <span className='font-bold text-[clamp(10px,2.2vw,20px)] lg:text-[1.3vw] mt-3 cursor-pointer'>{props.name}</span>
                </div>
                </Link>
    </div>
  )
}

export default Context
