import React from 'react'

function Newbody() {
  return (
    <div id='about' className='h-[680px] w-full flex bg-cover bg-center' style={{ backgroundImage: "url('/waveoflight.jpg')" }}>
        <div className='h-[680px] w-[50%] flex items-center justify-center'>
           <div className='h-[400px] w-[75%] justify-center items-center flex flex-col'>
              <button className='bg-[#f1c50e] w-[110px] p-2 rounded-3xl text-[17px] text-white font-bold '>About</button>
             <div className='text-[45px] font-bold text-white text-center'>WEB SOFTWARE <br /> DEVELOPERS</div>
             <div className='text-[17px] text-white text-center'>Taking seamless key performance indicators offline to maximise the long tail. Keeping your eye on the ball while performing a deep dive on the start-up mentality to derive convergence on cross-platform integration. Objectively innovate empowered manufactured products whereas parallel platforms.</div>
           </div>
        </div>
        <div className='h-[680px] w-[50%] flex flex-col justify-end relative overflow-hidden object-cover'>
            <img src="pp.png" className='h-[620px] w-[85%] absolute bottom-[-33px] left-0/2 object-contain'/>
        </div>
    </div>
  )
}

export default Newbody