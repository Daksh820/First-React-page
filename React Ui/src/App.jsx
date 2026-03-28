import React from 'react'
import Leftpage from './components/Section1/Leftpage'


const App = () => {

  const users = [
  {
     img:'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro:'',
    color: 'royalblue',
    tag :'Satiesfied'
  },
  {
    img:'https://images.unsplash.com/photo-1507206130118-b5907f817163?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    color:'lightseagreen',
    intro:'',
    tag : 'Underserved'
  },

  {
     img:'https://plus.unsplash.com/premium_photo-1723618936097-f78940fb26eb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro:'',
    color: 'royalblue',
    tag :'Satiesfied'
  },
  {
    img:'https://images.unsplash.com/photo-1601342630314-8427c38bf5e6?q=80&w=691&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    color:'lightseagreen',
    intro:'',
    tag : 'Underserved'
  }



  ]


  return (
    <div>
      <Leftpage users={users}/>
      
    </div>
  )
}

export default App
