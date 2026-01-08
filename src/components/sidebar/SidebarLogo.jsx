import { BrandIcon, BrandName } from "../Icons";

const SidebarLogo = () => {
  return (
    <section className="h-17">
      <div className="flex cursor-pointer items-center gap-2 px-6 pt-4 pb-3">
        <BrandIcon />
        <h1 className="font-bold text-xl">OrangeFarm</h1>
      </div>
    </section>
  );
};

export default SidebarLogo;
