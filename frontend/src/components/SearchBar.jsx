import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets';
import { useLocation } from 'react-router-dom';

const SearchBar = () => {

  const { search, setSearch, showSearchBar, setShowSearchBar } = useContext(ShopContext);
  const [visible , setVidible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if(location.pathname.includes('collection')){
      setVidible(true);
    }else{
      setVidible(false);
    }
  },[location]);
  

  return showSearchBar && visible ? (
    <div className='border-t border-b bg-gray-50 text-center'>
      <div className='w-[350px] inline-flex items-center justify-center border border-gray-500 px-5 py-2 my-5 mx-2 rounded-full  sm:w-1/2'>
        <input value={search} onChange={(e) => setSearch(e.target.value)} type="text" placeholder='Search'  className='flex-1 bg-inherit outline-none text-sm text-center' />
        <img src={assets.search_icon} className='w-4' alt="" />
      </div>
      <img onClick={() => setShowSearchBar(false)} src={assets.cross_icon} className='inline w-3 cursor-pointer' alt="" />
    </div>
  ) : null
}

export default SearchBar