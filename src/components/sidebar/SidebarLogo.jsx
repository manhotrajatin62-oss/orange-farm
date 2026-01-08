import { BrandIcon } from "../Icons";

const SidebarLogo = ({toggleSidebar}) => {
  return (
    <section className="h-17">
      <div className="flex w-fit cursor-pointer items-center gap-2 px-6 pt-4 pb-3">
        <BrandIcon />
      {!toggleSidebar &&  <h1 className="font-bold text-xl">OrangeFarm</h1>}
      </div>
    </section>
  );
};

export default SidebarLogo;
