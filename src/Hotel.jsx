import React from 'react'
import Hnavholder from './Hnavholder'
import Hfirstbody from './Hfirstbody'


function Hotel() {
  return (
    <div className='w-full h-screen bg-blue-500 items-center flex flex-col'>
        <Hnavholder/>
        <Hfirstbody/>
    </div>
  )
}

export default Hotel