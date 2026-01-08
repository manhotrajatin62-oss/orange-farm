import { ChatOnline, RevenueArrow, RightArrow } from "./Icons";
import avatar1 from "../assets/avatar/Avatar1.png";
import avatar2 from "../assets/avatar/Avatar2.png";
import avatar3 from "../assets/avatar/Avatar3.png";
import avatar4 from "../assets/avatar/Avatar4.png";

const Card = ({ heading, value, paragraph, link, chats }) => {
  const onlineChats = [
    {
      image: avatar1,
      color: "bg-light-orange",
      active: true,
    },
    {
      image: avatar2,
      color: "bg-light-orange",
      active: true,
    },
    {
      image: avatar3,
    },
    {
      image: avatar4,
    },
  ];

  return (
    <section
      className={`flex h-full grow flex-col ${chats ? "" : "gap-2"} rounded-2xl bg-white p-5 text-black`}
    >
      <h1 className={`${!chats ? "h-10 pb-4" : ""}  lg:text-lg font-semibold`}>
        {heading}
      </h1>
      {value && (
        <h2 className="flex h-14.5 w-32.25 items-center gap-2 text-3xl lg:text-4xl font-semibold">
          {value} {heading === "Revenues" && <RevenueArrow />}
        </h2>
      )}
      <p className={`${chats ? "text-sm" : "text-sm lg:text-base"} text-dark-grey`}>
        {paragraph}
      </p>
      {link && (
        <div className="flex h-[4.6631rem] items-end">
          <button className="text-dark-orange flex cursor-pointer items-center gap-1 text-sm whitespace-nowrap">
            {link} <RightArrow />
          </button>
        </div>
      )}

      {chats && (
        <div className="mt-6 flex gap-2">
          {onlineChats?.length > 0
            ? onlineChats?.map((item, i) => {
                return (
                  <div
                    key={i}
                    className={`${item?.color} h-14 w-14 rounded-2xl p-3`}
                  >
                    <div className="relative h-8 w-8">
                      <img src={item?.image} alt="onlineChats" />
                      {item?.active && (
                        <ChatOnline className={"absolute top-0 right-0"} />
                      )}
                    </div>
                  </div>
                );
              })
            : null}
        </div>
      )}
    </section>
  );
};

export default Card;
