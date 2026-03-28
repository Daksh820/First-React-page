import React from 'react'
import Rightpagecard from './Rightpagecard'

const Rightpage = (props) => {
  return (
    <div>
       <div className=' overflow-x-auto h-160 w-250 pt-[60px] pl-[10px] flex gap-[20px] overflow-hidden  '>

      {props.users.map(function(elem){


       return <Rightpagecard img={elem.img} />
      })}
       
      






     </div>
    </div>
  )
}

export default Rightpage
