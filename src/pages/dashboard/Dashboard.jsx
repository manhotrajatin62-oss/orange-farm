import { useContext } from "react";
import Card from "../../components/Card";
import Customers from "./Customers";
import GrowthChart from "./GrowthChart";
import MiniCard from "./MiniCard";
import NewDeals from "./NewDeals";
import QuarterGoal from "./QuarterGoal";
import TopStates from "./TopStates";
import { Context } from "../../context/Context";

const Dashboard = () => {

   const {toggleSidebar} = useContext(Context)

  const miniCard = [
    {
      heading: "Top month",
      body: "November",
      subtitle: "2019",
    },
    {
      heading: "Top year",
      body: "2023",
      subtitle: "96K sold so far",
      color: "grey",
    },
    {
      heading: "Top buyer",
      buyer: true,
    },
  ];

  return (
    <section className={`${toggleSidebar ? "lg:ml-26" : "lg:ml-68"} ml-4 transition-all duration-300  mt-4 mr-4 `}>
      {/* 1st row */}
      <section className="flex lg:h-52 mt-10 lg:mt-0 flex-wrap items-center gap-4">
        <Card
          heading={"Revenues"}
          value={"15%"}
          paragraph={"Increase compared to last week"}
          link={"Revenues report"}
        />
        <Card
          heading={"Lost deals"}
          value={"4%"}
          paragraph={"You closed 96 out of 100 deals"}
          link={"All deals"}
        />
        <QuarterGoal />
      </section>

      {/* 2nd row */}
      <section className="mt-4 flex-wrap lg:flex-nowrap flex gap-4">
        <Customers />
        <section className="flex flex-col gap-4">
          <GrowthChart />
          <section className="flex flex-wrap lg:flex-nowrap h-32 gap-4">
            {miniCard?.length > 0
              ? miniCard?.map((item) => {
                  return <MiniCard key={item?.heading} item={item} />;
                })
              : null}
          </section>
        </section>
      </section>

      {/* 3rd row */}
      <section className="my-4 flex flex-wrap lg:flex-nowrap lg:h-60 gap-4">
        <Card heading={"Chats"} paragraph={"2 unread messages"} chats />
        <TopStates />
        <NewDeals />
      </section>
    </section>
  );
};

export default Dashboard;
