import { useTheme } from "@mui/material/styles";
import ReactEcharts from "echarts-for-react";
import { useState, useEffect } from "react";
import { getEventDistribution } from "../../../../api/Consumer";

export default function DoughnutChart({ height, color = [] }) {
  const theme = useTheme();
  const [data, setData] = useState([]);

  useEffect(() => {
  getEventDistribution()
    .then((res) => {
      if (!res || !res.length) {
        setData([]);
        return;
      }

      // Sort descending by value
      const sorted = [...res].sort((a, b) => b.value - a.value);

      // Take top 3
      const topThree = sorted.slice(0, 3);

      // Sum the rest
      const othersValue = sorted
        .slice(3)
        .reduce((sum, item) => sum + item.value, 0);

      // Add "Others" if needed
      const finalData =
        othersValue > 0
          ? [...topThree, { name: "Others", value: othersValue }]
          : topThree;

      setData(finalData);
    })
    .catch(console.error);
}, []);

  const option = {
    legend: {
      show: true,
      itemGap: 20,
      icon: "circle",
      top: 0,
      textStyle: {
        fontSize: 13,
        color: theme.palette.text.secondary,
        fontFamily: theme.typography.fontFamily
      }
    },
    tooltip: {
      show: true,
      trigger: "item",
      formatter: "{b}: {c} ({d}%)"
    },
    label: {
      fontSize: 13,
      color: theme.palette.text.secondary,
      fontFamily: theme.typography.fontFamily
    },
    series: [
      {
        name: "Event Distribution",
        type: "pie",
        radius: ["45%", "72.55%"],
        center: ["50%", "50%"],
        avoidLabelOverlap: false,
        hoverOffset: 5,
        stillShowZeroSum: false,
        label: { show: true, position: "center" },
        color: color.length ? color : ["#223388", "rgba(34, 51, 136, 0.8)", "rgb(31, 43, 104)"],
        data: data,
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: "rgba(0, 0, 0, 0.5)"
          },
          label: {
            show: true,
            formatter: "{b} \n{c} ({d}%)",
            fontFamily: theme.typography.fontFamily,
            color: theme.palette.text.primary,
            fontSize: 14
          }
        }
      }
    ]
  };

  return <ReactEcharts style={{ height: height }} option={option} />;
}
