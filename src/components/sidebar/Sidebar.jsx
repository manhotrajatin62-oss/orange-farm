import { useContext, useState } from "react";
import SidebarLogo from "./SidebarLogo";
import SidebarNav from "./SidebarNav";
import SidebarOptions from "./SidebarOptions";
import { Context } from "../../context/Context";
import { IoCloseCircleOutline, IoMenu } from "react-icons/io5";

const Sidebar = () => {
  const { toggleSidebar, setToggleSidebar } = useContext(Context);

  const [mobileSidebar, setMobileSidebar] = useState(false);

  return (
    <>

    {/* mobile sidebar */}
      <aside>
        <section
          onClick={() => setMobileSidebar(true)}
          className="border-dark-orange bg-light-orange fixed top-5 left-5 z-97 block cursor-pointer rounded-2xl border p-2 lg:hidden"
        >
          <IoMenu className="text-dark-orange" size={20} />
        </section>

        <div
          onClick={() => setMobileSidebar(false)}
          className={`${mobileSidebar ? "block" : "hidden"} fixed top-0 right-0 bottom-0 left-0 z-98 bg-black/40`}
        />

        <aside
          className={`${mobileSidebar ? "left-0" : "-left-100"} fixed top-0 bottom-0 z-99 flex w-60 flex-col justify-between bg-white transition-all duration-300 ease-in-out`}
        >
          <IoCloseCircleOutline onClick={()=>setMobileSidebar(false)} size={25} className="absolute top-3 right-3" />
            <div>
              <SidebarLogo toggleSidebar={toggleSidebar} />
            <SidebarNav
              toggleSidebar={toggleSidebar}
              setToggleSidebar={setToggleSidebar}
            />
            </div>
         
          <SidebarOptions toggleSidebar={toggleSidebar} />
        </aside>
      </aside>


      {/* desktop sidebar */}

      <aside
        className={`fixed top-4 bottom-4 left-4 hidden h-full lg:flex ${toggleSidebar ? "w-18" : "w-60"} flex-col justify-between overflow-x-hidden overflow-y-auto rounded-2xl bg-white transition-[width] duration-300`}
      >
        <div>
          <SidebarLogo toggleSidebar={toggleSidebar} />
          <SidebarNav
            toggleSidebar={toggleSidebar}
            setToggleSidebar={setToggleSidebar}
          />
        </div>
        <SidebarOptions toggleSidebar={toggleSidebar} />
      </aside>
    </>
  );
};

export default Sidebar;
