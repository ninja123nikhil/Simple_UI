import React from 'react'
import Rightcardcontent from './Rightcardcontent';
const Rightcard = (props) => {
  return (
    <div className='h-full overflow-hidden relative w-70 rounded-4xl'>
       <img className='h-full w-full object-cover'  src={props.img} alt="" />

        <Rightcardcontent id={props.id}tag={props.tag}/>



      </div>
  )
}

export default Rightcard