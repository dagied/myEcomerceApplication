import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import Title from '../components/Title';
import RelatedProduct from '../components/RelatedProduct';


const Product = () => {

  const { productID } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);
  // start with null so we can easily check "not loaded" state
  const [productData, setProductData] = useState(null);
  const [image, setImage] = useState('');
  const [size,setSize] = useState('');

  // find the product by id (no need to map over whole array)
  const fetchProductData = () => {
    if (!products || !productID) return;
    const p = products.find((item) => item._id === productID);
    
    if (p) {
      setProductData(p);
      setImage(p.image?.[0] || '');
      console.log(p);
    }
  };

  useEffect(() => {
    fetchProductData();
  }, [productID, products]);
  
  return productData ? (
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>
        {/* display image */}
        <div className='flex flex-1 flex-col-reverse sm:flex-row gap-2  '>
            <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.5%] w-full'>
              {
                // guard the image mapping — productData may be null or not have images yet
                productData?.image?.map((item, index) => (
                  <img
                    src={item}
                    key={index}
                    onClick={() => setImage(item)}
                    className="w-[26%] sm:w-full flex-shrink-0 sm:mb-3 cursor-pointer"
                    alt={`product-${index}`}
                  />
                ))
              }
            </div>
            <div className='w-full sm:w[80%]'>
              <img className='w-full h-auto' src={image} alt="" />
            </div>
          </div>
          {/* display product data  */}

          <div className='flex-1'>
              <h1 className='text-3xl font-medium'>{productData.name}</h1>
              <div className='flex gap-1 items-center mt-2'>
                <div className='flex gap-2 items-center'>
                  <img className='w-3 5' src={assets.star_icon} alt="" />
                  <img className='w-3 5' src={assets.star_icon} alt="" />
                  <img className='w-3 5' src={assets.star_icon} alt="" />
                  <img className='w-3 5' src={assets.star_icon} alt="" />
                  <img className='w-3 5' src={assets.star_dull_icon} alt="" />
                  <p>(122)</p>
                </div>
              </div>
              <p className='font-medium mt-5 text-3xl'>{currency}{productData.price}</p>
              <p className='mt-5 text-gray-600 w-4/5'>{productData.description}</p>
              <div className='flex flex-col gap-3 my-5'>
                <p>Select Size</p>
                <div className='flex gap-2'>
                   {
                    productData.sizes.map((item,index) => (
                      <button onClick={() => setSize(item)} className={`py-2 px-4 border bg-gray-100 text-black cursor-pointer ${item === size ? 'border-orange-500' : ''} `}  key={index}>{item}</button>
                    ))
                  }
                </div>
                <button onClick={() => addToCart(productData._id, size)} className='py-3 px-8 text-white bg-black text-sm cursor-pointer w-[40%]  sm:w-[25%]'>Add to cart</button>
                <hr className='mt-8 w-4/5' />
                <div className='flex flex-col gap-2'>
                  <p className='text-gray-400 text-sm'>100% Original product.</p>
                  <p className='text-gray-400 text-sm'>Cash on delivery is available on this product.</p>
                  <p className='text-gray-400 text-sm'>Easy return and exchange policy within 7 days.</p>
                </div>
              </div>
          </div>   
      </div>
      <div className='flex mt-20'>
          <b className='font-medium border border-b-0  py-3 px-8'>Description</b>
          <p className='border border-b-0 border-l-0 py-3 px-8'>Reviews (122)</p>
      </div>
      <div className='border flex flex-col gap-3 py-4 pl-3 border-gray-400 text-gray-400'>
            <p>
              An e-commerce website is an online platform that facilitates the buying and selling of products or services over the internet. It serves as a virtual marketplace where businesses and individuals can showcase their products, interact with customers, and conduct transactions without the need for a physical presence. E-commerce websites have gained immense popularity due to their convenience, accessibility, and the global reach they offer.
            </p>
            <p>
              E-commerce websites typically display products or services along with detailed descriptions, images, prices, and any available variations (e.g., sizes, colors). Each product usually has its own dedicated page with relevant information.
            </p>
      </div>
      
      <RelatedProduct category={productData.category} subCategory={productData.subCategory} />
    </div>
  ) : <div className='opacity-0'></div>
}

export default Product