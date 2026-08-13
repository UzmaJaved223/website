import React from 'react'
import b1 from '../assets/b1.png'
import b7 from '../assets/b7.png'

const Blogs = () => {
    return (
        <div className='flex flex-col gap-5 items-center mb-5 mt-5 '>

            <div className='flex flex-col md:flex-row gap-6 md:gap-10 text-darkGreen font-dancing-script text-xl w-[90%] md:w-[80%] rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.35)] p-4 md:p-0'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRphS1Cxp1M1RWZOpWbh_zE2J_fhSijDVRfMqoKTdclIw&s=10" alt="" className='rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.35)] h-56 sm:h-64 md:h-80 w-full md:w-1/3 object-cover object-center' />
                <div className='w-full md:w-1/2 flex flex-col items-center gap-2 md:mt-10 text-center md:text-left'>
                    <h1 className='font-dancing-script text-3xl sm:text-4xl font-bold  text-warmpink'>The Art of Dressing Slowly.</h1>
                    <p>Fashion does not always have to be loud to be noticed.Sometimes, the most beautiful style is found in the quiet details—the softness of a fabric, the shape of a sleeve, the way a favorite piece moves when you walk, or the comfort of wearing something that simply feels like you.At LUMORA, we believe getting dressed can be more than choosing an outfit. It can be a small ritual of self-expression.</p>
                    
                </div>
            </div>

            <div className='flex flex-col md:flex-row md:justify-between text-darkGreen font-dancing-script text-xl bg-warmGreen shadow-[0_10px_30px_rgba(0,0,0,0.35)] w-[90%] md:w-[80%] rounded-2xl p-4 md:p-0 gap-6 md:gap-0'>
                <div className='w-full md:w-1/2 flex flex-col items-center gap-2 md:mt-10 md:ml-10 text-center md:text-left'>
                    <h1 className='font-dancing-script text-3xl sm:text-4xl font-bold'>Let Your Wardrobe Breathe</h1>
                    <p>There is something beautiful about simplicity. Neutral tones, delicate textures, relaxed silhouettes, and thoughtfully chosen layers can create an effortless look without trying too hard. Try pairing a structured piece with something soft. Mix textures instead of adding more colors. Let one beautiful detail become the focus. Sometimes, less really does say more.</p>
                    
                </div>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLKn-Zxq7qqZT-DFoCZ1dP9tm8DEmpAISgB5m3T61LjQ&s=10" alt=""  className='rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.35)] h-56 sm:h-64 md:h-80 w-full md:w-1/3 object-cover object-top'/>
            </div>

            <div className='flex flex-col md:flex-row gap-6 md:gap-10 text-darkGreen font-dancing-script text-xl bg-warmpink shadow-[0_10px_30px_rgba(0,0,0,0.35)] w-[90%] md:w-[80%] rounded-2xl p-4 md:p-0'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTapgFgCdPSzI2O2vNtyqcxoxRZWV8vS1HHkHbl52jLeg&s=10" alt="" className='rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.35)] h-56 sm:h-64 md:h-80 w-full md:w-1/3 object-cover object-top'/>
                <div className='w-full md:w-1/2 flex flex-col items-center gap-2 md:mt-10 md:ml-10 text-center md:text-left'>
                <h1 className='font-dancing-script text-3xl sm:text-4xl font-bold '>The Beauty of Timeless Pieces</h1>
                    <p>A good piece of clothing should not feel like it belongs to only one season.Look for pieces you can style differently as your mood changes. A classic shirt can become casual with denim, polished with tailored trousers, or feminine with a flowing skirt. When you choose versatile pieces, getting dressed becomes easier—and your personal style becomes clearer.</p>
                    </div>
            </div>

             <div className='flex flex-col md:flex-row md:justify-between text-darkGreen font-dancing-script text-xl shadow-[0_10px_30px_rgba(0,0,0,0.35)] w-[90%] md:w-[80%] rounded-2xl p-4 md:p-0 gap-6 md:gap-0'>
                <div className='w-full md:w-1/2 flex flex-col items-center  gap-2 md:mt-10 md:ml-10 text-center md:text-left'>
                    <h1 className='font-dancing-script text-3xl sm:text-4xl font-bold  text-warmpink'>Dress for the Feeling</h1>
                    <p>Instead of building your wardrobe around everything that is popular, start with the pieces that make you feel comfortable, confident, and effortlessly yourself.A flowing dress for a slow afternoon. A beautifully tailored shirt for a busy morning. A soft knit for evenings when you want to feel cozy. A simple accessory that changes the entire mood of an outfit. The best wardrobe is not necessarily the biggest one. It is the one where every piece has a reason to be there.</p>
                    
                </div>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNPkPLK1wNTR0yf6GG9ZHyutm1tNN7Y_rSwrZFr36brw&s=10" alt=""  className='rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.35)] h-56 sm:h-64 md:h-80 w-full md:w-1/3 object-cover object-center'/>
            </div>

        </div>
    )
}

export default Blogs