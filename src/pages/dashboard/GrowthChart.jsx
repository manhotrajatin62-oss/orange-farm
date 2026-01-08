import HighCharts from "highcharts";
import HighChartsReact from "highcharts-react-official";
import { CustomersDropdown } from "../../components/Icons";

const GrowthChart = () => {
  const options = {
    chart: {
      type: "areaspline", 
      height:200,
       backgroundColor: "transparent",
      spacing: [20, 20, 20, 20],
      width:440,
    //   scrollablePlotArea: {
    //   minWidth: 0,
    //   scrollPositionY: 0
    // }
    },

    title: {
      text: "",
      align: "left",
      style: {
        fontSize: "1.5rem",
      },
    },

    xAxis: {
       tickLength: 0,
      lineColor: "transparent",
      min: 2016,
      max: 2023,
      labels: {
        style: { color: "#6B7280" },
      },
      title: {
        enabled: false,
      },
      gridLineWidth: 2,
    },

    yAxis: {
      min: 0,
      max: 100000,
      tickPositions : [0, 10000, 20000, 50000, 100000],
       gridLineColor: "#F3F4F6",
      gridLineWidth: 1,
      title: {
        enabled: false,
      },  
      labels: {
        style: { color: "#6B7280" },
      },
    },

    tooltip: {
      enabled: false,
    },

    credits: {
      enabled: false,
    },

    legend: {
      enabled: false,
    },

    plotOptions: {
      series: {
        lineWidth: 1,
        pointStart: 2016,
        color: "#22C55E",
        marker: {
          enabled: false,
          states: {
            hover: {
              enabled: false,
            },
          },
        },
      },
      areaspline: {
        fillOpacity: 0.5,
      },
       area: {
        fillOpacity: 0.3,
      },
    },

    series: [
      {
        type : "areaspline",
        name: "",
        fillColor: {
            linearGradient: [0, 0, 0, 200],
            stops: [
              [0, "rgba(34,197,94,0.4)"],
              [1, "rgba(34,197,94,0)"],
            ],
          },
        data: [
          6000, 10000, 20000, 30000, 55000, 9000, 14000, 55000, 100000
        ],
        dashStyle: "shortdash",
        marker: {
          enabled: false,
        },
      },
    ],
  };

  return (
    <section className="rounded-2xl w-72 pt-5 lg:w-fit px-5 bg-white text-black">
      <div className="flex items-center justify-between">
        <h1 className=" text-center text-lg font-semibold" >Growth</h1>
        <span className="text-sm cursor-pointer flex items-center gap-1">
          Yearly
          <CustomersDropdown/>
        </span>
      </div>
      <div className="mx-auto ">
        <HighChartsReact highcharts={HighCharts} options={options} />
      </div>
    </section>
  );
};

export default GrowthChart;
