import React from 'react'
import Rightcard from './Rightcard'

const Rightcontent = (props) => {
  return (
    <div className='h-full p-6 w-2/3 flex flex-nowrap gap-5'>
      {props.users.map(function(elem, idx){
        return <Rightcard key={idx} id={idx} img={elem.img} tag={elem.tag}/>
      })}
      </div>
  )
}

export default Rightcontent