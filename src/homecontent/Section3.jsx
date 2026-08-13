import React, { useState, useEffect } from 'react'
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
import Reviews from './Reviews';

const Section3 = () => {

    const customers = [
        {
            id: 1,
            name: "Emma Carter",
            profession: "Fashion Blogger",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRopO3vklkodPw_5mI-P8kcKrELsNgyGPm38KtqJfgxVQ&s=10",
            rating: "5.0",
            review:
                "I absolutely loved my shopping experience with Lumora! The quality of the fabric exceeded my expectations, and the stitching was flawless. The outfit looked exactly like the pictures.",
        },
        {
            id: 2,
            name: "Sophia Bennett",
            profession: "Graphic Designer",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzxTvy4TYLML23_L1_ZUwSdFowy8sBfRSTCYa1lQL9NQ&s=10",
            rating: "4.9",
            review:
                "Beautiful quality, quick delivery, and elegant packaging. Everything fit perfectly, and I'll definitely shop here again.",
        },
        {
            id: 3,
            name: "Olivia Hayes",
            profession: "Marketing Manager",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfI-aLE0Ria9wyLiwCu0mI-b7YyQmnW1iLzJ4u9orSng&s=10",
            rating: "5.0",
            review:
                "One of the best online shopping experiences I've had. The designs are elegant, and the customer service was excellent.",
        },
        {
            id: 4,
            name: "Charlotte Brooks",
            profession: "Entrepreneur",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmrzSQ6HADVggb2BeRwSdjttcV3X9Tdggp9E4nTrhERrGt_BIRYsO4JnoC&s=10",
            rating: "5.0",
            review:
                "The colors, fabric, and stitching were all premium. My dress looked even better than the photos. Highly recommended!",
        },
    ];

    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => {
                if (prev === customers.length - 1) { 
                    return 0; 
                }
                return prev + 1;
            });
        }, 2000);
        return () =>
            clearInterval(interval);
    }, []);

    return (
        <div className='w-[95%] mb-10 flex flex-col rounded-xl bg-warmGreen'>
            <div className='h-70 flex flex-col md:flex-row items-center justify-evenly md:justify-between text-darkGreen font-playfair px-10'>
                <div>
                    <h1 className='font-dancing-script text-base sm:text-xl md:text-2xl lg:text-3xl font-bold'>
                        What Our Customers Say
                    </h1>
                </div>

                <Reviews customer={customers[current]} />

            </div>

        </div>
    )
}

export default Section3