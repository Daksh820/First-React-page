
import Leftheader from './Leftheader'
import Rightheader from './Rightheader'

const Header = () => {
  return (
    <div>
       <div  className ='flex flex-row justify-between  h-20 w-vw px-30 py-8 ' > 
           <Leftheader/>
           <br />
           <Rightheader/>
      </div>
    </div>
  )
}

export default Header
