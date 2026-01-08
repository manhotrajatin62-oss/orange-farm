import avatar1 from "../../assets/avatar/Avatar1.png";

const MiniCard = ({ item }) => {
  return (
    <section
      className={`flex w-38 grow flex-col justify-between ${item?.buyer ? "gap-2" : "gap-4"} rounded-2xl bg-white p-4 text-black`}
    >
      <h2 className="text-sm font-semibold text-[#7D7D7D]">{item?.heading}</h2>

      <div className="flex flex-col">
        <p className="text-dark-orange font-semibold">{item?.body}</p>
        <p
          className={`${item?.color === "grey" ? "text-dark-grey" : "font-bold text-[#FFA500]"} text-sm`}
        >
          {item?.subtitle}
        </p>
      </div>

      {item?.buyer && (
        <div className="flex lg:flex-col gap-4 lg:gap-0.5">
          <img className="w-fit lg:w-7" src={avatar1} alt="top buyer" />
          <div>
            <p className="text-sm font-semibold whitespace-nowrap">
            Maggie Johnson
          </p>
          <p className="text-dark-grey text-xs">Oasis Organic Inc.</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default MiniCard;
