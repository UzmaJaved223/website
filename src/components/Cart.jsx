import React, { useContext } from 'react'
import { cartContext } from "./Context/CartContext.jsx";
import { IoTrashOutline } from "react-icons/io5";
import { Link, useNavigate } from 'react-router-dom';

const Cart = () => {
    const { cartItems, removeItemFromCart, increaseQty, decreaseQty } = useContext(cartContext);

    const totalPrice = cartItems.reduce((sum, item) => {
        const price = parseFloat(item.price.replace('$', ''));
        return sum + price * item.quantity;
    }, 0);
    const navigate = useNavigate();

    if (cartItems.length === 0) {
        return (
            <div className='w-[89%] max-w-4xl mx-auto flex flex-col items-center justify-center text-darkGreen font-playfair mt-20 py-20'>
                <h1 className='text-3xl font-dancing-script font-bold mb-4'>Your Bag is Empty</h1>
                <button onClick={() => navigate(-1)} className='underline hover:font-semibold cursor-pointer'>Continue Shopping</button>
            </div>
        )
    }

    return (
        <div className='w-[89%] max-w-4xl mx-auto flex flex-col mt-20 text-darkGreen font-playfair mb-10'>
            <h1 className='text-3xl font-dancing-script font-bold mb-6 text-center'>Your Bag</h1>

            <div className='flex flex-col gap-4'>
                {cartItems.map((item) => (
                    <div key={item.id} className='flex items-center gap-4 bg-cream rounded-xl p-3 shadow-[0_0_10px_rgba(105,102,80,0.5)]'>
                        <img src={item.image} alt={item.name} className='h-20 w-20 object-cover rounded-lg' />

                        <div className='flex-1'>
                            <p className='font-bold'>{item.name}</p>
                            <p className='text-gray-400 text-sm'>{item.material}</p>
                            <p className='font-bold'>{item.price}</p>
                        </div>

                        <div className='flex items-center gap-3'>
                            <button
                                onClick={() => decreaseQty(item.id)}
                                className='w-7 h-7 flex items-center justify-center rounded-full bg-darkGreen text-background hover:cursor-pointer'
                            >
                                -
                            </button>
                            <span>{item.quantity}</span>
                            <button
                                onClick={() => increaseQty(item.id)}
                                className='w-7 h-7 flex items-center justify-center rounded-full bg-darkGreen text-background hover:cursor-pointer'
                            >
                                +
                            </button>
                        </div>

                        <button
                            onClick={() => removeItemFromCart(item.id)}
                            className='text-xl text-darkGreen hover:text-red-500 hover:cursor-pointer'
                        >
                            <IoTrashOutline />
                        </button>
                    </div>
                ))}
            </div>

            <div className='flex justify-between items-center mt-8 border-t pt-4 border-darkGreen'>
                <p className='text-xl font-bold'>Total: ${totalPrice.toFixed(2)}</p>
                <button onClick={() => navigate(-1)} className='underline hover:font-semibold cursor-pointer'>Continue Shopping</button>

                <button className='bg-darkGreen text-background py-2 px-6 rounded-full hover:bg-green hover:text-darkGreen hover:cursor-pointer'>
                    Checkout
                </button>
            </div>
        </div>
    )
}

export default Cart