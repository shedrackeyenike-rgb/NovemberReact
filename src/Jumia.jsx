import React, { useState } from 'react'
import Navofjumia from './Navofjumia';
import Bodyofjumia from './Bodyofjumia';

export default function Jumia() {

  const [count, setcount] = useState(0);
  const [empty, setempty] = useState(false);
  const [cartItems, setCartItems] = useState([]); 

  return (
    <div>
      <Navofjumia count={count} empty={empty} cartItems={cartItems} />
      <Bodyofjumia 
        count={count} 
        setcount={setcount} 
        empty={empty}
        setempty={setempty} 
        cartItems={cartItems}
        setCartItems={setCartItems} 
      />
    </div>
  )
}
