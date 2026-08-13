import React, { useState } from 'react'
import contact from '../assets/contact.png'

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev, [name]: value
        }));
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
        setFormData({ name: '', email: '', subject: '', message: '' });
    };
    return (
        <div className='font-dancing-script text-darkGreen'>
            <div className='w-full min-h-60 bg-warmCream px-5 py-8 flex flex-col items-center justify-center text-center'>
                <div className='flex flex-col items-center justify-center gap-5 max-w-2xl'>
                    <h1 className='text-2xl sm:text-3xl font-bold'>Send an Inquiry</h1>
                    <p className='font-playfair text-sm sm:text-base'>
                        Questions, thoughts or a quick hello? Send a message below or reach us at{' '}
                        <span className='font-bold underline cursor-pointer'>hello123@gmail.com</span>
                    </p>
                </div>
            </div>

            <div className='w-full bg-warmpink font-bold flex flex-col md:flex-row gap-6 md:gap-10'>
                <img
                    src={contact}
                    alt=""
                    className='object-cover w-full h-110 md:w-1/2'
                />

                <div className='flex flex-col gap-5 px-5 py-6 md:pt-5 md:pr-8 w-full md:w-1/2'>
                    <h1 className='text-2xl sm:text-3xl font-bold'>We would love to hear from you</h1>

                    <form className="flex flex-col gap-2" onSubmit={handleSubmit}>

                        <div className='flex flex-col sm:flex-row gap-3'>
                            <label className="flex flex-col gap-1 flex-1">
                                <span>Name</span>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="bg-warmCream rounded px-3 py-2 h-9 outline-none w-full"
                                />
                            </label>

                            <label className="flex flex-col gap-1 flex-1">
                                <span>Email</span>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="bg-warmCream rounded px-3 py-2 h-9 outline-none w-full"
                                />
                            </label>
                        </div>

                        <label className="flex flex-col gap-1">
                            <span>Subject</span>
                            <input
                                type="text"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                                className="bg-warmCream rounded px-3 py-2 h-9 outline-none w-full"
                            />
                        </label>

                        <label className="flex flex-col gap-1">
                            <span>Message</span>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                rows="3"
                                required
                                className="bg-warmCream rounded px-3 py-2 outline-none w-full"
                            ></textarea>
                        </label>

                        <button
                            type="submit"
                            className="bg-darkGreen text-warmCream rounded px-3 py-2 cursor-pointer hover:scale-95 self-start"
                        >
                            Submit
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Contact