import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

const PartFooter = () => {
  return (
    <div className='pt-10'>
      <div  className='w-full flex flex-col sm:flex-row items-center justify-between mt-10'>
        <div className='flex flex-col items-start gap-y-6  '>
          <img src={assets.logo} className='w-36' alt="Logo image" />
          <p className='w-96 mb-5 text-gray-500 text-sm sm:w-[350px] lg:w-[450px] lg:w-[646px]'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ipsa laudantium veritatis quas laborum facilis deserunt iure et suscipit fuga? Animi explicabo odio saepe et corporis nesciunt veniam molestiae error in.</p>
        </div>
        <div className='flex flex-row sm:flex-row items-start justify-between gap-[4rem]'>
          <div className='flex flex-col gap-3 w-1/2'>
            <p className='text-gray font-medium'>COMPANY</p>
            <div className='flex flex-col gap-2'>
              <Link className='hover:text-gray-500' to={'/'}>
                Home
              </Link>
              <Link className='hover:text-gray-500' to={'/about'}>
                About
              </Link>
              <Link className='hover:text-gray-500' to={'/product'}>
                Delivery
              </Link>
              <Link className='hover:text-gray-500' to={'/about'}>
                Privacy
              </Link>
            </div>
          </div>
          <div className='flex flex-col gap-3 w-1/2'>
            <p className='text-gray font-medium'>GET IN TOUCH</p>
            <div className='flex flex-col gap-2'>
              <p className='text-gray-500'>+251 996 621 508</p>
              <p className='text-gray-500' >mersenjaleta@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
      <hr className='w-full border border-gray-300 h-[1px] mt-10' />
      <p className='text-center text-sm text-gray-400 mt-5 mb-5'>Copyright 2025 ©  All Right Reserved.</p>
    </div>
    
  )
}

export default PartFooter