import { RevenueArrow, RightArrow } from "./Icons";

const Card = ({ heading, value, paragraph, link }) => {
  return (
    <section className="flex h-full min-h-50 w-102.5 min-w-[20rem] flex-col gap-2 rounded-2xl bg-white p-6 text-black">
      <h1 className="h-10 pb-4 text-lg font-semibold">{heading}</h1>
      <h2 className="flex h-14.5 w-32.25 items-center gap-2 text-5xl font-semibold">
        {value}{" "}
        {heading === "Revenues" && (
          <RevenueArrow/>
        )}
      </h2>
      <p className="text-dark-grey">{paragraph}</p>
      <div className="h-[4.6631rem] flex items-end pt-4">
        <button className="text-dark-orange flex items-center gap-1 whitespace-nowrap">
          {link}{" "}
          <RightArrow/>
        </button>
      </div>
    </section>
  );
};

export default Card;
