import React from 'react'
import { FaArrowRight } from "react-icons/fa";
import Context from '../Categories/Context.jsx'
import Collections from '../pages/Collections.jsx';
import { Link } from 'react-router-dom';

const Categories = () => {
  const categories = [
  {
    id: 1,
    name: "Women",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5JSmSWctbC5KDxMxBFel6AJZuamTVNsa1X-6ixvBdiQ&s=10",
    path: "/women"
  },
  {
    id: 2,
    name: "Men",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaY7Ey7gV2_6SsRtUi7DuFUtMgGlwMTKly_-P1evY_zQ&s=10",
    path: "/men"
  },
  {
    id: 3,
    name: "Kids",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTA68BWchppEOUwhLBlZ3RjHbZpm9nmgoS_s9tdS_6Pow&s=10",
    path: "/kids"
  },
  {
    id: 4,
    name: "Accessories",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4C1Wmjr49vgnLsScReM4q-I2D4XWz35gdb0I2qZb-hA&s=10",
    path: "/accessories"
  },
  {
    id: 5,
    name: "Footwear",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjAILH9rx2hcOY03wYCBoU4yE1FRR-5MyuerLpHNACSg&s=10",
    path: "/footwear"
  },
];
  return (
    <div className='w-[95%] lg:w-[90%] text-darkGreen font-playfair shadow-[0_0_15px_rgba(105,102,80,1)] p-2 sm:p-5 bg-warmpink rounded-xl mb-10 z-10'>
            <div className='flex gap-4 sm:flex-row flex-col justify-between'>
                <h1 className='font-dancing-script text-base sm:text-3xl font-bold'>Shop by Category</h1>
                <Link to='/collections'>
                <button className='flex items-center justify-center gap-2 sm:gap-5 bg-darkGreen text-cream rounded-full px-2 py-1 hover:scale-95 w-fit text-[12px] sm:text-base cursor-pointer'>Browse all <FaArrowRight /></button></Link>
            </div>
            <div id='cards' className='mt-2 sm:mt-4 lg:mt-6 flex flex-nowrap justify-between sm:justify-center gap-2 sm:gap-6 lg:gap-10 overflow-x-auto scroll-smooth'>
                {categories.map((category, idx) => {
                    return <div key={category.id}>
                        <Context id={category.id} name={category.name} image={category.image} path={category.path} />
                    </div>
                })}
        </div>
    </div>
  )
}

export default Categories
