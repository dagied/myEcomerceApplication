import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';

const CartTotal = () => {

  const { products, currency, delivery_fee, getTotalCartItems} = useContext(ShopContext);
  
  return (
    <div className='w-full'>
      <div className='text-2xl'>
        <Title title1={'CART'} title2={'TOTAL'} />
      </div>
      <div className='flex flex-col mt-2 gap-2 text-sm'>
        <div className='flex justify-between'>
          <p>Subtotal</p>
          <p>{currency}{getTotalCartItems()}.00</p>
        </div>
        <hr />
        <div className='flex justify-between'>
          <p>Shipping Fee</p>
          <p>{currency}{delivery_fee}.00</p>
        </div>
        <hr />
        <div className='flex justify-between'>
            <b>Total Amount</b>
            <b>{currency}{delivery_fee + getTotalCartItems()}.00</b>
        </div>
      </div>
    </div>
  )
}

export default CartTotal