
import {Routes, Route} from 'react-router-dom'
import Home from './pages/Home'
import Contact from './pages/Contact'
import Product from './pages/Product'
import Cart from './pages/Cart'
import About from './pages/About'
import Order from './pages/Order'
import Login from './pages/Login'
import PlaceOrder from './pages/PlaceOrder';


import NavBar from './components/NavBar'
import PartFooter from './components/PartFooter'
import Collection from './pages/Collection'
import SearchBar from './components/SearchBar'
import { ToastContainer, toast } from 'react-toastify';

const App = () => {
  
  return (
    // because the nav bar is available on every componenet it will be decleared globally
    <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[10vw]'>
      <ToastContainer />
      <NavBar />
      <SearchBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/collection" element={<Collection/>} />
        <Route path="/products/:productID" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
        <Route path='/about' element = {<About/>} />
        <Route path='/order' element = {<Order/>} />
        <Route path='/login' element = {<Login/>} />
        <Route path='/placeOrder' element = {<PlaceOrder/>} />
      </Routes>
      <PartFooter />
    </div>
  )
}

export default App