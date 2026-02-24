
import Navbar from './Navbar';
import Page1Content from './Page1Content';
function Section1 (props){
  console.log(props.users);
  
  return (
    <div className=''>
      <Navbar/>
      <Page1Content user={props.users}/>
    </div>
  )
}

export default Section1;