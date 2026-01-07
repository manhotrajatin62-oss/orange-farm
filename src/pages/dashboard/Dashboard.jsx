import Card from "../../components/Card";

const Dashboard = () => {
  return (
    <section className="mt-4 mr-4 ml-78">
      {/* 1st row */}
      <section className="flex h-[16.3507rem] items-center gap-4">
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
      </section>
    </section>
  );
};

export default Dashboard;
