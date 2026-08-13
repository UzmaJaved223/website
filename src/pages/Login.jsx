import React, { useState } from 'react'
import login from '../assets/login.png'
import { Link } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';

const Login = () => {
    const [formData, setFormData] = useState({ name: '', password: ''});
        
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
                else{
                  toast.success("Login Successfully!")
                }
                setFormData({ name: '', password: '' });

            };

            
  return (
    <div className='w-full md:h-130 text-darkGreen flex flex-col md:flex-row-reverse gap-0 md:gap-6 lg:gap-16 font-playfair'>
      <img src={login} alt="" className='w-full h-56 sm:h-72 md:h-full md:w-2/3 object-cover rounded-t-2xl md:rounded-t-none md:rounded-l-2xl shadow-[0_0_20px_rgba(105,102,80,0.4)]' />
      <div className='flex flex-col gap-2 items-center justify-center px-5 md:px-6 py-8 md:py-0 w-full md:w-1/2'>
        <h1 className='text-2xl sm:text-3xl font-bold font-dancing-script'>Sign In</h1>
        <form action="" 
        onSubmit={handleSubmit}
        className='flex flex-col gap-7 w-full max-w-sm mt-5'>
        <input type="text" name='name' placeholder='Full Name'
        value={formData.name}
        onChange={handleChange}
        className='bg-cream w-full outline-none px-4 py-2 rounded-full'/>
        <input type="password" name="password" id="" placeholder='Password' 
        value={formData.password}
        onChange={handleChange}
        className='bg-cream px-4 py-2 rounded-full w-full  outline-none'/>
        <button  className='bg-darkGreen text-cream  font-bold p-2 cursor-pointer hover:scale-95 mt-5 rounded-full w-full' type="submit">Sign In</button>
        </form>
        <p>Don't have an account? <Link to='/register'><span className='underline font-bold cursor-pointer'>Create Account</span></Link></p>
      </div>
    </div>
  )
}

export default Login