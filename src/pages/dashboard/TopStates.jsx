import HighCharts from "highcharts";
import HighChartsReact from "highcharts-react-official";

const TopStates = () => {
  const options = {
    chart: {
      type: "bar",
      backgroundColor: "transparent",
      height: 220,
      // width: 250,
    },

    responsive: {
      rules: [
        {
          condition: {
            maxWidth: 1024,
          },
          chartOptions: {
            chart: {
              width: 300,
            },
          },
        },
        {
          condition: {
            minWidth: 1024,
          },
          chartOptions: {
            chart: {
              width: 250,
            },
          },
        },
      ],
    },

    title: {
      text: "Top states",
      align: "left",
      style: {
        fontWeight: "600",
        fontSize: "1.1rem",
        color: "black",
      },
    },

    xAxis: {
      categories: ["NY", "MA", "NH", "OR"],
      lineWidth: 0,
      tickWidth: 0,
      labels: {
        style: {
          fontWeight: "600",
          color: "black",
        },
      },
    },

    yAxis: {
      visible: false,
    },

    legend: {
      enabled: false,
    },

    tooltip: {
      enabled: false,
    },

    credits: {
      enabled: false,
    },

    plotOptions: {
      bar: {
        borderRadius: 8,
        pointPadding: 0.1,
        groupPadding: 0,
        dataLabels: {
          enabled: true,
          align: "right",
          formatter: function () {
            return this.y >= 1000 ? this.y / 1000 + "k" : this.y;
          },
          style: {
            fontWeight: "600",
            color: "black",
          },
        },
      },
    },

    series: [
      {
        data: [
          {
            y: 120000,
            color: {
              linearGradient: {
                x1: 0,
                y1: 1,
                x2: 0,
                y2: 0,
              },
              stops: [
                [0, "#FFCD71"],
                [1, "#FFFFFF"],
              ],
            },
          },
          {
            y: 80000,
            color: {
              linearGradient: {
                x1: 0,
                y1: 1,
                x2: 0,
                y2: 0,
              },
              stops: [
                [0, "#FFCD71"],
                [1, "#FFFFFF"],
              ],
            },
          },
          {
            y: 70000,
            color: {
              linearGradient: {
                x1: 0,
                y1: 1,
                x2: 0,
                y2: 0,
              },
              stops: [
                [0, "#FFCD71"],
                [1, "#FFFFFF"],
              ],
            },
          },
          {
            y: 50000,
            color: {
              linearGradient: {
                x1: 0,
                y1: 1,
                x2: 0,
                y2: 0,
              },
              stops: [
                [0, "#FFCD71"],
                [1, "#FFFFFF"],
              ],
            },
          },
        ],
      },
    ],
  };

  return (
    <section className="grow w-65 rounded-2xl bg-white pt-4 pl-4 text-black">
      <div className="mx-auto">
        <HighChartsReact highcharts={HighCharts} options={options} />
      </div>
    </section>
  );
};

export default TopStates;
