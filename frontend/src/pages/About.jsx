import React from 'react'
import Title from '../components/Title';
import { assets } from '../assets/assets';

const About = () => {
  return (
    <div className='border-t pt-5 sm:pt-20 mb-4 sm:mb-12'>
      <div className='text-xl sm:text-2xl text-center '>
          <Title title1={'ABOUT'} title2={'US'} />
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16 items-center justify-center'>
        <img src={assets.about_img} className=' w-full md:max-w-[500px] ' alt="" />
        <div className='w-full text-sm text-gray-600 mb-10 flex flex-col sm:w-full md:w-2/4 justify-center  gap-6 '>
          <p>Forever was born out of a passion for innovation and a desire to revolutionize the way people shop online. Our journey began with a simple idea: to provide a platform where customers can easily discover, explore, and purchase a wide range of products from the comfort of their homes.</p>
          <p>Since our inception, we've worked tirelessly to curate a diverse selection of high-quality products that cater to every taste and preference. From fashion and beauty to electronics and home essentials, we offer an extensive collection sourced from trusted brands and suppliers.</p>
          <b className='text-gray-700'>Our Mission</b>
          <p>Our mission at Forever is to empower customers with choice, convenience, and confidence. We're dedicated to providing a seamless shopping experience that exceeds expectations, from browsing and ordering to delivery and beyond.</p>
        </div>
      </div>
      <div className='text-start text-xl py-4'>
        <Title title1={'WHY'} title2={'CHOOSE US'} />
      </div>
      <div className='flex flex-col sm:flex-row mb-20 text-sm'>
        <div className='border py-8 sm:py-20 px-10 sm:px-16 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='w-3/4 text-gray-600'>We meticulously select and vet each product to ensure it meets our stringent quality standards.</p>
        </div>
        <div className='border py-8 sm:py-20 px-10 sm:px-16 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='w-3/4 text-gray-600'>With our user-friendly interface and hassle-free ordering process, shopping has never been easier.</p>
        </div>
        <div className='border py-8 sm:py-20 px-10 sm:px-16 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='w-3/4 text-gray-600'>Our team of dedicated professionals is here to assist you the way, ensuring your satisfaction is our top priority.</p>
        </div>
      </div>
      <div className='flex flex-col gap-6 mt-20 items-center justify-center'>
        <p className='font-medium text-2xl'>Subscribe now & get 20% off</p>
        <p className='text-sm text-gray-600'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. </p>
        <div className='flex gap-3'>
          <input type="email" placeholder='Enter your email' className='border rounded border-gray-400 w-full px-3 py-2 sm:w-[450px]'/>
          <button className='bg-black text-white font-light px-8 py-3 rounded cursor-pointer'>Subscribe</button>
        </div>
      </div>
    </div>
  )
}

export default About