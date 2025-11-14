import React from 'react'
import { MoveRight } from 'lucide-react';
const Rightcardcontent = (props) => {
  return (
     <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
          <h1 className='bg-white text-xl font-semibold rounded-full h-10 w-10 flex justify-center items-center'>{props.id+1}</h1>
             <div>
               <p className='text-s leading-normal text-white mb-10'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam excepturi cumque quaerat odio, expedita similique!</p>
               <div className='flex items-center'>
                <button className='bg-blue-600 text-white font-medium px-5 py-3 rounded-full '>{props.tag}</button>
                <button className='bg-blue-600 text-white font-medium px-3 py-3 rounded-full '> <MoveRight /></button>
               </div>
             </div>

        </div>
  )
}

export default Rightcardcontent