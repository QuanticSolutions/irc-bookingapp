import { useTheme } from "@mui/material/styles";
import ReactEcharts from "echarts-for-react";

export default function ComparisonChart({ height, color = [] }) {
  const theme = useTheme();

  const option = {
    grid: { top: "10%", bottom: "10%", left: "12%" },
    legend: { show: true },
    color: ["#223388", "rgba(34, 51, 136, 0.8)"],
    barGap: 0,
    barMaxWidth: "64px",
    dataset: {
      source: [
        ["Month", "Website", "App"],
        ["Jan", 2200, 1200],
        ["Feb", 800, 500],
        ["Mar", 700, 1350],
        ["Apr", 1500, 1250],
        ["May", 2450, 450],
        ["June", 1700, 1250]
      ]
    },
    xAxis: {
      type: "category",
      axisLine: { show: false },
      splitLine: { show: false },
      axisTick: { show: false },
      axisLabel: { fontSize: 13, fontFamily: "roboto", color: theme.palette.text.secondary }
    },
    yAxis: {
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: theme.palette.text.secondary, opacity: 0.15 } },
      axisLabel: { fontSize: 13, fontFamily: "roboto", color: theme.palette.text.secondary }
    },
    series: [{ type: "bar", name:"Cash" }, { type: "bar", name:"Online" }]
  };

  return <ReactEcharts style={{ height: height }} option={{ ...option }} />;
}
