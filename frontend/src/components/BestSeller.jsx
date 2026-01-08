import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import ProductItem from './ProductItem';

const BestSeller = () => {

  const {products} = useContext(ShopContext);
  const [bestSeller,SetBestSeller] = useState([]);

  useEffect(() =>{
    const bestProduct = products.filter((items) => (items.bestseller));
    SetBestSeller(bestProduct.slice(0,5))
  },[]);
  
  return (
    <div className='my-10'>
      <div className='text-center py-8 text-3xl '>
        <Title title1={'Best'} title2={'Seller'}  />
        <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis sed nobis omnis officiis assumenda vitae.
        </p>
      </div>

      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 gap-y-6'>
       {
         bestSeller.map((items,index)=>(
           <ProductItem key={index} id={items._id} image={items.image} name={items.name} price={items.price} />
         ))
       }
      </div>

    </div>
  )
}

export default BestSeller