import React, { useContext, useState } from 'react'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { assets } from '../assets/assets'
import { ShopContext } from '../context/ShopContext'

const placeOrder = () => {

  const [method,setMethod] = useState('cod');
  const {navigator} = useContext(ShopContext);
  
  return (
    <div className='flex flex-col sm:flex-row justify-between gap-5 pt-5 sm:pt-14 min-h-[80vh] overflow-hidden'>
      <div className='flex flex-col w-full sm:w-[480px]'>
        <div className='text-xl sm:text-2xl  my-3'>
          <Title title1={'DELIVERY'}  title2={'INFORMATION'}/>
        </div>
        <div className='flex gap-2 mb-3'>
          <input type="text" placeholder='First Name' className='w-full border border-gray-300 px-3 py-2 rounded-full'/>
          <input type="text" placeholder='Last Name' className='w-full border border-gray-300 px-3 py-2 rounded-full'/>
        </div>
        <input type="email" placeholder='Enter your email' className='border border-gray-300 px-3 py-2 rounded-full mb-3'/>
        <input type="text" placeholder='Street' className='border border-gray-300 px-3 py-2 rounded-full mb-3'/>
        <div className='flex gap-2 mb-3'>
          <input type="text" placeholder='City' className='w-full border border-gray-300 px-3 py-2 rounded-full '/>
          <input type="text" placeholder='State' className='w-full border border-gray-300 px-3 py-2 rounded-full '/>
        </div>
        <div className='flex gap-2 mb-3'>
          <input type="number" placeholder='Zipcode' className='w-full border border-gray-300 px-3 py-2 rounded-full '/>
          <input type="text" placeholder='Country' className='w-full border border-gray-300 px-3 py-2 rounded-full '/>
        </div>
        <input type="number" placeholder='Phone Number' className='border border-gray-300 px-3 py-2 rounded-full '/>
      </div>
      <div className='mt-8'>
        <div className='mt-3 min-w-80'>
          <CartTotal />
          <div className='mt-12'>
            <Title title1={'PAYMENT'} title2={'METHOD'} />
            <div className='flex flex-col lg:flex-row items-center gap-3 '>
              <div onClick={() => setMethod('stripe')} className='flex gap-3 items-center cursor-pointer border border-gray-400 rounded p-2 px-3'>
                  <p className={`min-w-3.5 h-3.5 rounded-full border border-gray-400 ${method === 'stripe' ? 'bg-green-400' : ''}`}></p>
                  <img src={assets.stripe_logo} className='h-5 mx-4' alt="" />
              </div>
              <div onClick={() => setMethod('razo')} className='flex gap-3 items-center cursor-pointer border border-gray-400 rounded p-2 px-3'>
                  <p className={`min-w-3.5 h-3.5 rounded-full border border-gray-400 ${method === 'razo' ? 'bg-green-400' : ''}`}></p>
                  <img src={assets.razorpay_logo} className='h-5 mx-4' alt="" />
              </div>
              <div onClick={() => setMethod('cod')} className='flex gap-3 items-center cursor-pointer border border-gray-400 rounded p-2 px-3'>
                  <p className={`min-w-3.5 h-3.5 rounded-full border border-gray-400 ${method === 'cod' ? 'bg-green-400' : ''}`}></p>
                  <p className='h-5 text-sm text-gray-700 font-medium'>CASH ON DELIVERY</p>
              </div>
            </div>
          </div>
        </div>
        <div className=' text-end'>
          <button onClick={() => navigator('/order')} className='w-full sm:w-[200px] bg-black text-white px-8 py-3 text-sm my-3 cursor-pointer'>PLACE ORDER</button>
        </div>
      </div>

    </div>
  )
}

export default placeOrder