import SidebarLogo from "./SidebarLogo";
import SidebarNav from "./SidebarNav";
import SidebarOptions from "./SidebarOptions";

const Sidebar = () => {
  return (
    <nav className="fixed top-4 bottom-4 left-4 flex h-full w-60 flex-col justify-between overflow-x-hidden overflow-y-auto rounded-2xl bg-white">
      <div>
        <SidebarLogo />
        <SidebarNav />
      </div>
      <SidebarOptions />
    </nav>
  );
};

export default Sidebar;
