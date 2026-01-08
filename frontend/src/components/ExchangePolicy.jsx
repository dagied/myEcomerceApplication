import React from 'react'
import { assets } from '../assets/assets'

const ExchangePolicy = () => {
  return (
    <div className='my-10 flex flex-col sm:flex-row items-center justify-evenly gap-30'>
      <div className='flex flex-col gap-1 text-center'>
        <img src={assets.exchange_icon} className='w-12 mx-auto mb-5' alt="exchange icon" />
        <p className='font-medium text-sm text-gray'>Easy Exchange Policy</p>
        <p className='text-gray-500 text-sm'>We offer hassle free  exchange policy</p>
      </div>
       <div className='flex flex-col gap-1 text-center'>
        <img src={assets.quality_icon} className='w-12 mx-auto mb-5' alt="exchange icon" />
        <p className='font-medium text-sm text-gray'>7 Days Return Policy</p>
        <p className='text-gray-500 text-sm'>We provide 7 days free return policy </p>
      </div>
       <div className='flex flex-col gap-1 text-center'>
        <img src={assets.support_img} className='w-12 mx-auto mb-5' alt="exchange icon" />
        <p className='font-medium text-sm text-gray'>Best Customer Support</p>
        <p className='text-gray-500 text-sm'>We provide 24/7 customer support</p>
      </div>
    </div>
  )
}

export default ExchangePolicy