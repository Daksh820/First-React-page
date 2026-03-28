import React from 'react'
import Leftpagecontenttop from './Leftpagecontenttop'
import Leftpagecontentmid from './Leftpagecontentmid'
import Leftpagecontentbottom from './Leftpagecontentbottom'
import Rightpage from '../Section2/Rightpage'

const Leftpagecontent = (props) => {
  return (
    <div className='flex flex-row'>
        <div className='h-160 w-140  pl-[120px]' >
        <Leftpagecontenttop/>
        <Leftpagecontentmid/>
        <Leftpagecontentbottom/>
     </div>
    <Rightpage users={props.users} />
      

     </div>
  )
}

export default Leftpagecontent
