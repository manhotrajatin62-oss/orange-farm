import { RevenueArrow, RightArrow } from "./Icons";

const Card = ({ heading, value, paragraph, link, className }) => {
  return (
    <section className="flex h-full w-[20rem] grow flex-col gap-2 rounded-2xl bg-white p-5 text-black">
      <h1 className="h-10 pb-4 text-lg font-semibold">{heading}</h1>
      <h2 className="flex h-14.5 w-32.25 items-center gap-2 text-4xl font-semibold">
        {value} {heading === "Revenues" && <RevenueArrow />}
      </h2>
      <p className="text-dark-grey">{paragraph}</p>
      <div className="flex h-[4.6631rem] items-end">
        <button className="text-dark-orange text-sm flex cursor-pointer items-center gap-1 whitespace-nowrap">
          {link} <RightArrow />
        </button>
      </div>
    </section>
  );
};

export default Card;
