import { createContext, useEffect, useState } from "react";
import { products } from "../assets/assets";
import cart from "../pages/Cart";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";


export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const currency = '$';
  const delivery_fee = 10;
  const [search, setSearch] = useState('');
  const [showSearchBar,setShowSearchBar] = useState(false);
  const [cartItem,setCartItem] = useState({});
  const navigator = useNavigate();

const addToCart = async (itemID,size) => {
  let cartData = structuredClone(cartItem);
  if(!size) {
    toast.error('Select Product Size!');
    return;
  }
  if(cartData[itemID]){
    if(cartData[itemID][size]){
      cartData[itemID][size] += 1;
    }else{
      cartData[itemID][size] = 1;
    }
  }else{
    cartData[itemID] = {};
    cartData[itemID][size] = 1;
  }

  setCartItem(cartData);

}

const getTotalCartItems = () => {
  let totalAmout = 0;
  for(const items in cartItem){
    let cartInfo = products.find((product) => product._id === items);
    for(const item in cartItem[items]){
      try{
        if(cartItem[items][item]){
          totalAmout = cartInfo.price * cartItem[items][item];
        }
      }catch(error){

      }
    }
  }
  return totalAmout;
}

const getCountCart = () => {
  let totalCount = 0;
  for(const items in cartItem){
    for(const item in cartItem[items]){
      try {
        if(cartItem[items][item] > 0){
          totalCount += cartItem[items][item];
        }
      } catch (error) {
        
      }
    }
  }
  return totalCount;
}

const updateQuantity = async (itemID, size, quantity) => {
  let cartData = structuredClone(cartItem);
  // ensure item exists
  if (!cartData[itemID]) return;

  // normalize quantity to number
  const qty = Number(quantity);

  if (isNaN(qty)) return;

  if (qty <= 0) {
    // remove this size
    if (cartData[itemID][size]) delete cartData[itemID][size];
    // if no sizes left for this item, remove the item entirely
    if (Object.keys(cartData[itemID]).length === 0) delete cartData[itemID];
  } else {
    // set/update quantity
    cartData[itemID][size] = qty;
  }

  setCartItem(cartData);
}

  const value = {
    products, currency, delivery_fee,
    search, setSearch, showSearchBar, setShowSearchBar,
    cartItem,addToCart,
    getCountCart,
    updateQuantity,
    getTotalCartItems,
    navigator
  }

  return (
    <ShopContext.Provider value={value}>
      {props.children}
    </ShopContext.Provider>
  )

}

export default ShopContextProvider;