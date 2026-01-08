import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'

const contact = () => {
  return (
    <div className='border-t pt-5 sm:pt-20 mb-4 sm:mb-12 '>
      <div className='text-xl text-center'>
        <Title title1={'CONTACT'} title2={'US'} />
      </div>
      <div className='flex flex-col md:flex-row gap-6 sm:gap-16 justify-center my-20'>
        <img src={assets.contact_img} className='w-full md:max-w-[480px]' alt="" />
        <div className='flex flex-col gap-6 text-gray-600 justify-center items-start'>
          <p className='text-xl '>Our Store</p>
          <p>54709 Willms Station Suite 350,<br /> Washington, USA</p>
          <p>Tel: (415) 555‑0132</p>
          <p>Email: greatstackdev@gmail.com</p>
          <p className='font-medium text-lg text-black mt-10'>Careers at Forever</p>
          <p>Learn more about our teams and job openings.</p>
          <button className='bg-white border text-sm cursor-pointer py-3 px-8 hover:bg-black hovet:text-white transition-all duration-500 '>Explore Jobs</button>
        </div>
      </div>
      <div className='flex flex-col gap-6 mt-20 items-center justify-center'>
        <p className='font-medium text-2xl'>Subscribe now & get 20% off</p>
        <p className='text-sm text-gray-600'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. </p>
        <div className='flex gap-3'>
          <input type="email" placeholder='Enter your email' className='border rounded border-gray-400 w-full px-3 py-2 sm:w-[450px]'/>
          <button className='bg-black text-white font-light px-8 py-3 rounded cursor-pointer '>Subscribe</button>
        </div>
      </div>
    </div>
  )
}

export default contact