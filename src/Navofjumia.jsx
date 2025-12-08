import React from 'react'
import { TiShoppingCart } from "react-icons/ti";
import { GiPistolGun } from "react-icons/gi";
import { useNavigate } from 'react-router-dom';

export default function Navofjumia({ count, empty }) {
  const navigate = useNavigate()
  return (
    <div className='w-full h-[50px] bg-yellow-300 flex items-center justify-between fixed top-0 mb-[90px]'>
      <div>
        <h1 className='flex w-full items-center justify-center text-[40px] font-semibold'>
          Saints's Online Glock Store <GiPistolGun className='text-[40px] ml-2.5' />
        </h1>
      </div>

      <div className='w-[100px] items-center justify-center'>
        <div onClick={()=>navigate("/about")} className='text-[22px] flex items-center justify-center hover:text-orange-400 hover:scale-105 active:animation-shake'><TiShoppingCart className='text-[30px]' /><span className={`absolute h-[18px] w-[18px] rounded-full flex items-center justify-center text-[15px] text-white ml-[36px] mb-[28px] font-bold bg-orange-400 ${empty ? "opacity-100" : "opacity-0"}`}> {count}</span></div>
      </div>
    </div>
  )
}
