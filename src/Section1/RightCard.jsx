import React from 'react'
import { ArrowRight } from 'lucide-react';
const RightCard = (props) => {
    console.log(props);
    
  return (
    <div className='h-full w-1/3 relative shrink-0 rounded-3xl'>
        <img className='h-full w-full object-cover rounded-3xl' src={props.name} alt="img" />
        <div className='h-full top-0 left-0 w-full absolute flex flex-col justify-between'>
        <div className='h-9 w-9 flex justify-center items-center bg-white rounded-full mx-5 my-5'>
            <p className='font-bold text-sm'>{props.id+1}</p>
        </div>
        <div className='pb-5 '>
            <p className='text-sm font-bold p-5  leading-normal text-black bg-trasparent bg-white bg-opacity-25 rounded-full'>👉{props.quotes}</p>
            <div className='flex gap-9  ml-8 mb-5'>
                <button className='bg-blue-500 rounded-full h-max w-max p-2 relative top-7'>Satisfied</button>
                <button className='bg-blue-500 rounded-full h-max w-max p-2 relative top-7'><ArrowRight /></button>
            </div>
        </div>
        </div>
    </div>
  )
}
export default RightCard;