import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';


const Collection = () => {

  const { products , search , showSearchBar } = useContext(ShopContext) || {};
  const [showFilter, setShowFilter] = useState(false);
  const [showProduct, setShowProduct] = useState([]);
  const [category,setCategory] = useState([]);
  const [subCategory,setSubCategory] = useState([]);
  const [sortType,setSortType] = useState('relevent');
  

  const toggleCategory = (e) => {
    if(category.includes(e.target.value)){
      setCategory(prev => prev.filter(item => item !== e.target.value))
    }else{
      setCategory(prev => [...prev,e.target.value])
    }
  }

  const subToggleCategory = (e) => {
    if(subCategory.includes(e.target.value)){
      setSubCategory(prev => prev.filter(items => items !== e.target.value))
    }else{
      setSubCategory(prev => [...prev,e.target.value])
    }
  }

  const applyFilter = () => {
    let productsCopy = products.slice();

    if(category.length > 0){
      productsCopy = productsCopy.filter(items => category.includes(items.category));
    }

    if(showSearchBar && search){
      productsCopy = productsCopy.filter(items => items.name.toLowerCase().includes(search.toLowerCase()));
    }

    if(subCategory.length > 0){
      productsCopy = productsCopy.filter(items => subCategory.includes(items.subCategory));
    }

    setShowProduct(productsCopy)

  }

  const sortProduct = () => {
    let showProductCopy = showProduct.slice();

    switch(sortType){
      case 'low-to-heigh' :
        setShowProduct(showProductCopy.sort((a,b) => (a.price - b.price)));
        break;
      case 'high-to-low' :
        setShowProduct(showProductCopy.sort((a,b) => (b.price - a.price)));
        break;
      default :
        applyFilter();
        break;
    }
  }
// now we  can remove it cuz we implement this logic inside applyFilter
  // useEffect(() => {
  //   // update when products change (guard if products undefined)
  //   setShowProduct(products || []);
  // }, [products]);

  useEffect(() => {
    applyFilter();
  },[category,subCategory,search,showSearchBar]);

  useEffect(() => {
    sortProduct();
  },[sortType]);


  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>
        {/* filter option */}
        <div className='min-w-60'>
          <p onClick={() => setShowFilter(!showFilter)} className='my-2 text-xl flex gap-2 items-center cursor-pointer'>FILTERS
          <img src={assets.dropdown_icon} className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`} alt="dropdown" />
          </p>
          {/* catagories */}
          <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
            <p className='mb-3 font-medium text-sm'>CATAGORIES</p>
            <div className='flex flex-col gap-2 font-light text-gray-700'>
                <p className='flex gap-2'>
                  <input type="checkbox" className='w-3' value={'Men'} onChange={toggleCategory} /> Men
                </p>
                <p className='flex gap-2'>
                  <input type="checkbox" className='w-3' value={'Women'} onChange={toggleCategory} /> Women
                </p>
                <p className='flex gap-2'>
                  <input type="checkbox" className='w-3' value={'Kids'} onChange={toggleCategory} /> Kids
                </p>
            </div>
          </div>
          <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
            <p className='mb-3 font-medium text-sm'>TYPE</p>
            <div className='flex flex-col gap-2 font-light text-gray-700'>
                <p className='flex gap-2'>
                  <input type="checkbox" className='w-3' value={'Topwear'} onChange={subToggleCategory}/> Topwear
                </p>
                <p className='flex gap-2'>
                  <input type="checkbox" className='w-3' value={'Bottomwear'}onChange={subToggleCategory} /> Bottomwear
                </p>
                <p className='flex gap-2'>
                  <input type="checkbox" className='w-3' value={'Winterwear'} onChange={subToggleCategory} /> Winterweare
                </p>
            </div>
          </div>
       </div>
       <div className='flex-1'>
          <div className='flex justify-between text-base sm:text-2xl mb-4'>
            <Title title1={'ALL'} title2={'COLLECTION'} />
            <select onChange={(e) => setSortType(e.target.value)} className='border-2 border-gray-300 text-sm px-2'>
              <option value="relevent">Sort by : Relevent</option>
              <option value="low-to-heigh">Sort by : Low to High</option>
              <option value="high-to-low">Sort by : High to Low</option>
            </select>
          </div>

          {/* render products */}

          <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
            {showProduct && showProduct.length ? (
              showProduct.map((p) => (
                <ProductItem key={p._id} id={p._id} image={p.image} name={p.name} price={p.price} />
              ))
            ) : (
              <p className='col-span-full text-center text-gray-500'>No products to display</p>
            )}
          </div>


       </div>
     </div>
  )
}

export default Collection