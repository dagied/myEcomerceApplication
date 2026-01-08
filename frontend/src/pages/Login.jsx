import React, { useState } from 'react'


const login = () => {

  const [currentPage,setCurrentPage] = useState('Sign up');
  const onsubbmitingdefault = async  (e) => {
    e.preventDefault();
  }
  return (
    <form  onSubmit={onsubbmitingdefault} className='flex flex-col items-center w-[90%] sm:w-96 m-auto mt-14 gap-6'>

      <div className='inline-flex gap-2 items-center mt-10 mb-2'>
        <p className='prata0regular text-3xl'>{currentPage}</p>
        <hr className='border-none w-8 h-[1.5px]  bg-gray-800' />
      </div>
      {currentPage === 'Login' ? '' : <input type="text" placeholder='Name'  className='w-full py-2 px-3 border border-gray-800 rounded'  required/>}
      <input type="email" placeholder='Email' className='w-full py-2 px-3 border border-gray-800 rounded' required/>
      <input type="password" placeholder='Password'className='w-full py-2 px-3 border border-gray-800 rounded' required />
      <div className='w-full text-sm flex justify-between mt-[-8px]'>
        <p className='cursor-pointer hover:underline'>Forgot password?</p>
          {
            currentPage === 'Login' 
            ? <p  className='cursor-pointer' onClick={() => setCurrentPage('Sign up')}>Creat Account</p> 
            : <p className='cursor-pointer' onClick={() => setCurrentPage('Login')}>Login Here</p>
          }
      </div>
      <button className='px-8 py-3 bg-black text-white cursor-pointer'>{currentPage === 'Login' ? 'Sign In' : 'Sign Up'}</button>
    </form>

  )
}

export default login