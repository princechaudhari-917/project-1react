import React from 'react'
import Rightcontent from './Rightcontent'
import Leftcontent from './Leftcontent'
import Mainko from './Mainko'

const Pagecontent = () => {
  return (
    <div className='  w-full h-[90vh]   flex gap-1 py-10 px-10 '>
        <Rightcontent/>
        <Mainko />
        
        
      
    </div>
  )
}

export default Pagecontent
