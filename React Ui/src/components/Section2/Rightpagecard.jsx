import React from 'react'

const 
Rightpagecard = (props) => {
  return (
    <div>
       <div className='  h-120 w-70  rounded-2xl pt-[10px] flex flex-col justify-between bg-contain bg-no-repeat bg-cover bg-center'
       style={{backgroundImage:`url(${props.img})`}}
       
       >
        <div className=' h-10  pl-[20px]'>
          <div className='h-10 w-10 rounded-full bg-white  flex justify-center items-center text-2xl'>
            <h1>1</h1>
          </div>

        </div>
        <div className='h-80  '>
          <div className='h-50 pr-[50px] pl-[20px] pt-[90px] text-white'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit, officiis ratione id error odit modi omnis itaque. Exercitationem, ut quas.
            
          </div>
          <div className='h-30 pt-[55px] pl-[20px] flex flex-row'>
          <div className='h-10 w-40 bg-blue-800 rounded-full flex items-center pl-[18px] text--4xl text-white '>
             <h1>Satisfied</h1>
          </div>
          <div className='h-10 w-10 bg-blue-800 rounded-full ml-[-7px] flex justify-center items-center text-white'> 
               <h1>@</h1>
          </div>
          </div>

        </div>

       </div>

    </div>
  )
}

export default Rightpagecard
