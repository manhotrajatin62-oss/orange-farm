import SidebarLogo from './SidebarLogo'
import SidebarNav from './SidebarNav'
import SidebarOptions from './SidebarOptions'

const Sidebar = () => {
  return (
    <nav className='bg-white fixed top-4 left-4 bottom-4 rounded-2xl w-70'>
        <SidebarLogo/>
        <SidebarNav/>
        <SidebarOptions/>
    </nav>
  )
}

export default Sidebar