import {
  AllReports,
  Collapse,
  Conversations,
  Customers,
  Dashboard,
  Deals,
  Dropdown,
  Export,
  Geography,
  Search,
} from "../Icons";

const SidebarNav = ({ toggleSidebar, setToggleSidebar }) => {
  const sidebarItems = [
    {
      svg: <Dashboard />,
      title: "Dashboard",
    },
    {
      svg: <Customers />,
      title: "Customers",
    },
    {
      svg: <AllReports />,
      title: "All reports",
    },
    {
      svg: <Geography />,
      title: "Geography",
    },
    {
      svg: <Conversations />,
      title: "Conversations",
    },
    {
      svg: <Deals />,
      title: "Deals",
    },
    {
      svg: <Export />,
      title: "Export",
    },
  ];

  return (
    <section className="relative h-[calc(100dvh-15rem)] overflow-scroll lg:h-auto lg:overflow-hidden flex flex-col gap-2 p-2">
      {/* search input */}
      <div className={`${toggleSidebar ? "px-1" : "px-3"} h-13 w-fit pb-3`}>
        <div className="flex h-10 items-center gap-2 rounded-[1.25rem] border border-[#F1F1F1] px-4 py-3">
          <Search />

          {!toggleSidebar && (
            <input
              placeholder="Search"
              type="text"
              name="search"
              id="search"
              autoComplete="on"
              className="h-8 w-[90%] outline-0 placeholder:text-[#7D7D7D]"
            />
          )}
        </div>
      </div>

      {/* sidebar items */}
      {sidebarItems?.length > 0
        ? sidebarItems?.map((item) => {
            return (
              <div
                className={`${toggleSidebar ? "w-fit" : ""} hover:bg-light-orange relative flex h-10 max-w-[20rem] cursor-pointer items-center gap-3 rounded-3xl px-5 py-3`}
                key={item?.title}
              >
                {item?.svg}
                {!toggleSidebar && (
                  <h2 className="whitespace-nowrap">{item?.title}</h2>
                )}
                {item?.title === "Customers" && !toggleSidebar && <Dropdown />}
              </div>
            );
          })
        : null}

      {/* collapse */}
      <Collapse
        toggleSidebar={toggleSidebar}
        setToggleSidebar={setToggleSidebar}
      />
    </section>
  );
};

export default SidebarNav;
