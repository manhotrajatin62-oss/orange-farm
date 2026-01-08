import Card from "../../components/Card";
import GrowthChart from "./GrowthChart";
import QuarterGoal from "./QuarterGoal";
import TopStates from "./TopStates";

const Dashboard = () => {
  return (
    <section className="mt-4 mr-4 ml-68">
      {/* 1st row */}
      <section className="flex h-52 items-center gap-4">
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
      <section className="flex h-52 items-center gap-4">
        <GrowthChart />
      </section>

      {/* 3rd row */}
      <section>
        <TopStates className="flex h-52 items-center gap-4" />
      </section>
    </section>
  );
};

export default Dashboard;
