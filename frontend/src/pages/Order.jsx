import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'

const order = () => {

  const {products, currency} = useContext(ShopContext);
 
  
  return (
     products.slice(1,4).map((item,index)=> (
      <div className='flex flex-col mt-5 sm:mt-12 border-t border-b py-4 border-gray-200'>
        <div className='flex flex-col sm:flex-row items-center justify-between gap-3'>
            <div className='flex gap-3' >
              <img src={item.image[0]} className='w-16 sm:w-20' alt="" />
              <div className='flex flex-col gap-3'>
                <p>{item.name}</p>
                <div className='flex gap-2'>
                  <p className='text-sm text-gray-600 '>{currency}{item.price}</p>
                  <p className='text-sm text-gray-600 '>Quantity: 1</p>
                  <p className='text-sm text-gray-600 '>Size: L </p>
                </div>
                <p className='text-sm'>Date: <span className='text-gray-600'>25,jun,2024</span></p>
              </div>
            </div>
            <div className='flex gap-1 items-center'>
                <p className='w-2 h-2 bg-green-500 border border-green-400 rounded-full'></p>
                <p>Rady To Ship</p>
            </div>
            <button className='border px-8 py-3 border-gray-100 cursor-pointer rounded-sm'>Track Order</button>
          </div>
      </div>
     ))
    
  )
}

export default order