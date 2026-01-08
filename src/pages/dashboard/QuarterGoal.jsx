import HighCharts from "highcharts";
import HighChartsReact from "highcharts-react-official";
import { RightArrow } from "../../components/Icons";

const QuarterGoal = () => {
  const options = {
    chart: {
      plotBackgroundColor: null,
      plotBorderWidth: 0,
      plotShadow: false,
      width: 200,
      height: 160,
    },

    title: {
      text: "84%",
      align: "center",
      verticalAlign: "middle",
      y: 10,
      style: {
        fontSize: "1.5rem",
      },
    },

    tooltip: {
      enabled: false,
    },

    plotOptions: {
      pie: {
        startAngle: -90,
        endAngle: 90,
        size: "100",
        enableMouseTracking: false,
        dataLabels: {
          enabled: false,
        },
        states: {
          hover: {
            enabled: false,
          },
        },
      },
    },
    credits: {
      enabled: false,
    },

    series: [
      {
        type: "pie",
        innerSize: "80%",
        size: "150",
        data: [
          { y: 84, color: "#FFCD71" },
          { y: 16, color: "#FFF7E8" },
        ],
      },
    ],
  };

  return (
    <section className="relative flex h-full w-65 flex-col gap-2 overflow-hidden rounded-2xl bg-white p-5 text-black">
      <h1 className="h-10 pb-0 text-center text-lg font-semibold">
        Quarter goal
      </h1>

      <div className="mx-auto">
        <HighChartsReact highcharts={HighCharts} options={options} />
      </div>

      <div className="absolute bottom-5 left-[50%] flex h-[4.6631rem] translate-x-[-50%] items-end">
        <button className="text-dark-orange text-sm flex cursor-pointer items-center gap-1 whitespace-nowrap">
          All goals
          <RightArrow />
        </button>
      </div>
    </section>
  );
};

export default QuarterGoal;
