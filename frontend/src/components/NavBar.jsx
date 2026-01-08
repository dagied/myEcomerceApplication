import { useContext, useState } from 'react'
import {assets} from '../assets/assets'
import { Link, NavLink } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';

const NavBar = () => {

  const [visible,setVisible] = useState(false);
  const { setShowSearchBar, getCountCart } = useContext(ShopContext);

  return (
    <div className='flex items-center justify-between py-5  font-medium'>
      <Link to={'/'}>
        <img src={assets.logo} className='w-36' alt="logo image" />
      </Link>
      <ul className='hidden sm:flex gap-5 text-sm text-gray-700 hidden'>
        <NavLink to={'/'} className='flex flex-col items-center gap-1'>
          <p>Home</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>
        <NavLink to={'/collection'} className='flex flex-col items-center gap-1'>
          <p>Collection</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>
        <NavLink to={'/about'} className='flex flex-col items-center gap-1'>
          <p>About</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>
        <NavLink to={'/contact'} className='flex flex-col items-center gap-1'>
          <p>Contact</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
        </NavLink>
      </ul>
      <div className='flex items-center gap-6'>
        <img onClick={() => setShowSearchBar(true)} className='w-5 cursor-pointer' src={assets.search_icon}  alt="search icon" />
        <div className='group relative'>
          <Link to={'/login'}><img src={assets.profile_icon} className='w-5 cursor-pointer' alt="profile" /></Link>
          <div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4 '>
              <div className='flex flex-col gap-4 w-36 py-3 px-5  bg-slate-100 text-gray-500 rounded'>
                <p className='cursor-pointer hover:text-black'>My Profile</p>
                <p className='cursor-pointer hover:text-black'>Orders</p>
                <p className='cursor-pointer hover:text-black'>Log Out</p>
              </div>
          </div>
        </div>
        <Link to={'/cart'} className='relative'>
          <img src={assets.cart_icon} className='w-5' alt="cart" />
          <p className='absolute text-white bg-black w-4 text-center leading-4 bottom-[-5px] right-[-5px] aspect-square text-[8px] rounded-full'>{getCountCart()}</p>
        </Link>
        <img onClick={() => setVisible(true)} src={assets.menu_icon} className='w-5 min-w-5 sm:hidden cursor-pointer' alt="humberger menu" />
      </div>
      <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? 'w-[70%]' : 'w-0'}`}>
          <div className='flex flex-col text-gray gap-4 p-6'>
            <div onClick={()=> setVisible(false)} className='flex gap-3 items-center pt-3  cursor-pointer '>
              <img src={assets.dropdown_icon} className='h-4 rotate-180 text-gray' alt="" />
              <p>Back</p>
            </div>
            <NavLink onClick={()=> setVisible(false)} to='/'>Home</NavLink>
            <NavLink onClick={()=> setVisible(false)} to='/collection'>Collection</NavLink>
            <NavLink onClick={()=> setVisible(false)} to='/about'>About</NavLink>
            <NavLink onClick={()=> setVisible(false)} to='/contact'>Contact</NavLink>
          </div>
      </div>
    </div>
  )
}

export default NavBar