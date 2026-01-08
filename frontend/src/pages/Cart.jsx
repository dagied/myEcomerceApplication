import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title';
import { assets } from '../assets/assets';
import CartTotal from '../components/CartTotal';


const cart = () => {

  const { products, currency , cartItem,updateQuantity, navigator } = useContext(ShopContext);
  const [cartData,setCartData] = useState([]);
  

  useEffect(() => {
    const tempData = [];
    for(const items in cartItem){
      for(const item in cartItem[items]){
        tempData.push(
          {
            _id:items,
            size:item,
            quantity: cartItem[items][item]
          }
        )
      }
    }
    setCartData(tempData);
  },[cartItem])
  
  return (
    <div className='border-t pt-12'>
      <div className='text-2xl mb-4'>
        <Title title1={'YOUR'} title2={'CART'} />
      </div>
      <div>
        {
          cartData.map((item,index) => {
            const productData = products.find((product) => product._id === item._id);

            return (
              <div key={index} className='py-4 border-t  grid grid-cols-[4fr_0,5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4'>
                <div className='flex item-center gap-6'>
                  <img src={productData.image[0]} className='w-16 sm:w-20' alt="" />
                  <div>
                    <p className='text-sm font-medium '>{productData.name}</p>
                    <div className='flex gap-3 items-center my-2'>
                      <p>{currency}{productData.price}</p>
                      <p className='px-2 sm:px-3 aspect-square border sm:py-1 bg-gray-100'>{item.size}</p>
                    </div>
                  </div>
                </div>
                <input onChange={(e) => updateQuantity(item._id,item.size,e.target.value)} className='border max-w-20 sm:max-w-20  px-1 sm:px-2 py-1' type="number" min={1} defaultValue={item.quantity} />
                <img onClick={() => updateQuantity(item._id,item.size,0)} src={assets.bin_icon} className='w-4 cursor-pointer' alt="" />
              </div>
            )
          })
        }
      </div>

      <div className='flex justify-end my-20'>
        <div className='w-full sm:w-[450px]'>
          <CartTotal />
          <div className='w-full text-end'>
            <button onClick={() => navigator('/placeOrder')} className='bg-black text-white px-8 py-3 text-sm my-3 cursor-pointer'>PROCEED TO CHECKOUT</button>
          </div>
        </div>
      </div>
      
      
    </div>
  )
}

export default cart