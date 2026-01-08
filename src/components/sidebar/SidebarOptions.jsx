import avatar from "../../assets/avatar/Avatar.png";
import { Logout, Settings } from "../Icons";

const SidebarOptions = ({ toggleSidebar }) => {
  return (
    <section className={`flex h-45  flex-col gap-3 px-2 pt-4 pb-6`}>
      {/* user */}
      <div className={`${toggleSidebar ? "pl-2" : "px-5"} flex h-10 items-center gap-3 `}>
        <img src={avatar} alt="user" />

        {!toggleSidebar && (
          <div className="flex h-9.25 w-24.5 flex-col gap-1">
            <h3 className="font-semibold whitespace-nowrap">Gustavo Xavier</h3>

            <span className="bg-mild-orange w-fit gap-2 rounded-3xl px-1.5 text-xs">
              Admin
            </span>
          </div>
        )}
      </div>

      {/* settings logout */}
      <div className="flex h-20.5 flex-col gap-0.5">
        <div className="hover:bg-light-orange flex h-10 w-fit cursor-pointer items-center gap-3 rounded-3xl px-5 py-3">
          <Settings />
          {!toggleSidebar && <h3>Settings</h3>}
        </div>

        <div className="hover:bg-light-orange flex h-10 w-fit cursor-pointer items-center gap-3 rounded-3xl px-5 py-3">
          <Logout />
          {!toggleSidebar && <h3 className="text-[#B01212] whitespace-nowrap">Log out</h3>}
        </div>
      </div>
    </section>
  );
};

export default SidebarOptions;
