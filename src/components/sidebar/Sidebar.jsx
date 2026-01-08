import { useContext } from "react";
import SidebarLogo from "./SidebarLogo";
import SidebarNav from "./SidebarNav";
import SidebarOptions from "./SidebarOptions";
import { Context } from "../../context/Context";

const Sidebar = () => {
  
  const {toggleSidebar, setToggleSidebar} = useContext(Context)

  return (
    <nav
      className={`fixed top-4 bottom-4 left-4 flex h-full ${toggleSidebar ? "w-18" : "w-60"} flex-col justify-between overflow-x-hidden overflow-y-auto rounded-2xl bg-white transition-[width] duration-300 `}
    >
      <div>
        <SidebarLogo toggleSidebar={toggleSidebar} />
        <SidebarNav
          toggleSidebar={toggleSidebar}
          setToggleSidebar={setToggleSidebar}
        />
      </div>
      <SidebarOptions toggleSidebar={toggleSidebar} />
    </nav>
  );
};

export default Sidebar;
