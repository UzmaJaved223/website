import React, { useState } from 'react'
import register from '../assets/register.png'
import { Link } from 'react-router-dom'
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";
import toast, { Toaster } from 'react-hot-toast';

const Register = () => {
     const [formData, setFormData] = useState({ name: '', email: '', password: ''});
    
        const handleChange = (e) => {
            const { name, value } = e.target;
            setFormData(prev => ({
                ...prev, [name]: value
            }));
        };
        const handleSubmit = (e) => {
            e.preventDefault();
            if (formData.password.length < 6){
                  toast.error('Password must be of atleast 6 characters!')
                }else if(formData.name.length < 1){
                  toast.error('Enter your name!')
                } 
                else if(!formData.email.includes("@") || !formData.email.includes(".")){
                  toast.error('Enter valid email')
                }
                else{
                  toast.success("Successful Registration!")
                }
            setFormData({ name: '', email: '', password: '' });
        };
  return (
    
    <div className='min-h-130 w-full text-darkGreen flex flex-col md:flex-row gap-6 md:gap-20 font-playfair'>
      <img src={register} alt="" className='w-full h-56 sm:h-72 md:h-full md:w-1/2 object-cover rounded-t-2xl md:rounded-t-none md:rounded-r-2xl shadow-[0_0_20px_rgba(105,102,80,0.4)]' />
      <div className='flex flex-col gap-2 items-center justify-center px-5 pb-8 md:pb-0 w-full md:w-auto'>
        <h1 className='text-2xl sm:text-3xl font-bold font-dancing-script'>Create Account</h1>
        <p className='flex flex-col sm:flex-row gap-3 w-full sm:w-auto'>
          <span className='flex gap-3 items-center justify-center border border-gray-300 px-2 py-1 rounded-xl cursor-pointer hover:scale-102 text-sm sm:text-base'><FcGoogle />Sign up with Google</span>
          <span className='flex gap-3 items-center justify-center border border-gray-300 px-2 py-1 rounded-xl cursor-pointer hover:scale-102 text-sm sm:text-base'><FaFacebook className='text-blue-600'/>Sign up with facebook</span>
        </p>
        <p>(OR)</p>
        <form action="" 
        onSubmit={handleSubmit}
        noValidate
        className='flex flex-col gap-7 w-full max-w-sm mt-5'>
        <input type="text" name='name' placeholder='Full Name'
        value={formData.name}
        onChange={handleChange}
        className='border-b border-gray-300 w-full outline-none'/>
        <input type="email" name="email" id=""  placeholder='Email' 
        value={formData.email}
        onChange={handleChange}
        className='border-b border-gray-300 w-full  outline-none'/>
        <input type="password" name="password" id="" placeholder='Password' 
        value={formData.password}
        onChange={handleChange}
        className='border-b border-gray-300 w-full  outline-none'/>
        <button className='bg-darkGreen text-warmCream  font-bold p-2 cursor-pointer hover:scale-95 mt-5 rounded-xl w-full' type="submit">Create Account</button>
        </form>
        <p >Already have an account? <Link to= '/login'><span className='underline font-bold cursor-pointer'>Log In</span></Link> </p>
      </div>
    </div>
  )
}

export default Register