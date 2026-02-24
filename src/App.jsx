import React from 'react'
import Section1 from './Section1/Section1.'
import Section2 from './Section2/Section2'


const App = () => {
  let Data = [
  {
    
    url:"https://i.ibb.co/ZR4DrFyk/Screenshot-20250611-094017.jpg",
    quote:"Some good boys are even better without connection "
  },
  {
    
    url:"https://i.ibb.co/rtgtQ6w/1713349870469.png",
    quote:"No pain No Gain☠️"
    },
  {
    
    url:"https://i.ibb.co/qyy13np/1718440807287.jpg",
    quote:"Arise awake until goal is unreached "
  },
  {
    
    url:"https://i.ibb.co/XkyDttp2/IMG-20250603-184252.png",
    quote:"life is unpredictable"

    },
  {
    
    url:"https://i.ibb.co/qyy13np/1718440807287.jpg",
    quote:"Some times its better to be alone"
  },
  {
    
    url:"https://i.ibb.co/B5w0CbK8/Free-Fire-06-04-2025-07-14-57.png",
    quote:"life is unpredictable"

    },
  {
    
    url:"https://i.ibb.co/B5w0CbK8/Free-Fire-06-04-2025-07-14-57.png",
    quote:"Some times its better to be alone"
  },
]
  return (
  <>
  <Section1 users={Data}/>
  <Section2/>
  </>
  )
}

export default App
