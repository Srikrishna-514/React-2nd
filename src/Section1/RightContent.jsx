import React from 'react'
import RightCard from './RightCard';
// let Data = [
//   {
//     id:"1",
//     url:"https://i.ibb.co/ZR4DrFyk/Screenshot-20250611-094017.jpg",

//   },
//   {
//     id:'2',
//     url:"https://i.ibb.co/XkyDttp2/IMG-20250603-184252.png"
//     },
//   {
//     id:'3',
//     url:"https://i.ibb.co/qyy13np/1718440807287.jpg"
//   },
//   {
//     id:'2',
//     url:"https://i.ibb.co/XkyDttp2/IMG-20250603-184252.png"
//     },
//   {
//     id:'3',
//     url:"https://i.ibb.co/qyy13np/1718440807287.jpg"
//   },
// ]
const RightContent = (props) => {
  console.log(props.Mainlist);
  
  return (
    <div id='right' className='h-full w-3/4 mx-5 flex overflow-x-auto flex-nowrap gap-3 '>
      {props.Mainlist.map((list,index)=>{
        return<RightCard name={list.url} id={index} quotes={list.quote}/>
    
      })}
      
  </div>
  )
}

export default RightContent;