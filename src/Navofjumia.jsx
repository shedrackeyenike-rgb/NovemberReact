import React from 'react'
import { TiShoppingCart } from "react-icons/ti";
import { GiPistolGun } from "react-icons/gi";

export default function Navofjumia({ count }) {
  return (
    <div className='w-full h-[50px] bg-yellow-300 flex items-center justify-between fixed top-0'>
      <div>
        <h1 className='flex w-full items-center justify-center text-[40px] font-semibold'>
          Saints's Online Glock Store <GiPistolGun className='text-[40px] ml-2.5' />
        </h1>
      </div>

      <div className='w-[100px] items-center justify-center'>
        <div className='text-[22px] flex items-center justify-center hover:text-orange-400'><TiShoppingCart className='text-[30px]' />Cart <span className='absolute text-[15px] text-white ml-[80px] mb-[18px] font-bold'> {count}</span></div>
      </div>
    </div>
  )
}
