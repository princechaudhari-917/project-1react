import React from 'react'

const Leftone = (ev) => {
  return (
    <div className='w-70 h-full  rounded-full relative  ' >
        <img className='h-full object-cover rounded-4xl   w-full ' src={ev.img} alt="" />
        <div className=' top-0 left-4 w-70 h-full p-4 absolute flex flex-col justify-between'>
          <div className='w-10 font-bold h-10  text-black  mt-3 bg-white rounded-full text-center flex justify-center items-center text-2xl '>{ev.id}</div>
          <div className='p-2 gap-6'>
            <p className='text-white text-2xl leading-8'>{ev.title}</p>
            <div className=' mt-10 flex justify-between   '>
              <button className=' py-2 px-7  text-white bg-blue-500 text-xl rounded-full'>{ev.btt} </button>
              <button className='py-2 px-4 text-white bg-blue-500 text-xl rounded-full'><i className="ri-arrow-right-line"></i></button>
            </div>
          </div>
          
           </div>
      </div>
  )
}

export default Leftone
