import React from 'react'

import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Content = (props) => {
  console.log(props.user);
  
  return (
    <div className='py-10 w-full h-[87vh] flex gap-4 items-center px-18'>
        <LeftContent/>
        <RightContent Mainlist = {props.user}/>
    </div>
  

  )
}

export default Page1Content