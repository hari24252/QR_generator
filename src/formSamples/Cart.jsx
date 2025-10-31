import {useState} from 'react'

export const Cart = () => {
    const [cartCount,setcartCount]=useState(0);
    const Handleclick=()=>setcartCount(cartCount+1);
  return (
    
    <>
    <h1>Number items in thte cart {cartCount}</h1>
    <button onClick={Handleclick}>Add to Cart</button>
    
    
    </>
  )
}
