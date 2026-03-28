
import Header from './Header'
import Leftpagecontent from './Leftpagecontent'

const Leftpage = (props) => {
  return (
    <div>
     <Header/>
     <Leftpagecontent users={props.users}/>
     
    
    </div>
  )
}

export default Leftpage
