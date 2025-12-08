import React from 'react';
import { useLocation } from "react-router-dom";

function Receiverjumia() {
  const location = useLocation();


  const cartItems = Array.isArray(location.state) ? location.state : [];

  if (cartItems.length === 0) {
    return <h1 className="text-center mt-20 text-2xl">Your cart is empty</h1>;
  }

  return (
    <div className="p-10 grid grid-cols-3 gap-4 mt-[60px]">
      {cartItems.map((product, index) => (
        <div key={index} className="bg-white p-3 rounded shadow">
          <img src={product.image} className="w-full h-[200px] object-contain" alt={product.title} />
          <h2 className="font-bold mt-2">{product.title}</h2>
          <p className="mt-1">${product.price}</p>
        </div>
      ))}
    </div>
  );
}
export default Receiverjumia