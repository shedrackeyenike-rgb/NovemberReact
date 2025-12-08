import React, { useState, useEffect } from 'react';
import Receiverjumia from './Receiverjumia';

export default function Bodyofjumia({ count, setcount, empty, setempty }) {

  const [item, setInput] = useState([]);
  const [selecteditems, setselecteditems] = useState([]);

  
  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setInput(data))
      .catch(err => console.error("API Error:", err));
  }, []);

  
  const handleclick = (product) => {
    setselecteditems(prev => [...prev, product])
  };
  
  return (
    <div className='flex gap-6'>
      
      <Receiverjumia products={selecteditems} />

      
      <div className='grid grid-cols-4 gap-x-2 gap-y-4 p-2.5'>
        {item.map(product => (
          <div key={product.id} className='bg-black p-3 text-white rounded-[10px] mt-[5px]'>

            <div className='h-[260px] bg-white p-1 rounded-md'>
              <img src={product.image} className='h-full w-full cursor-pointer' />
            </div>

            <p className='mt-2 text-[15px] font-semibold whitespace-nowrap overflow-hidden text-ellipsis'>
              {product.title}
            </p>

            <p className='mt-2 text-sm font-semibold hover:text-blue-800 cursor-pointer'>
              ${product.price}
            </p>

            <p className='mt-2 text-[15px] font-semibold whitespace-nowrap overflow-hidden text-ellipsis'>
              {product.description}
            </p>

            <button 
              onClick={() => {
                handleclick(product);
                setcount(count + 1);
                setempty(true);
              }}
              className='w-full h-[33px] bg-green-600 rounded-md text-[15px] font-bold flex items-center justify-center mt-[20px]'>
              Add to CART
            </button>

          </div>
        ))}
      </div>
    </div>
  );
}
