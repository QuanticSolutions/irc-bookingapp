import { useTheme } from "@mui/material/styles";
import ReactEcharts from "echarts-for-react";
import { useState, useEffect, useMemo } from "react";
import { getMonthlyPayments } from "../../../../api/Consumer";

export default function ComparisonChart({ height, color = [] }) {
  const theme = useTheme();
  const [dataset, setDataset] = useState([]);

  useEffect(() => {
    getMonthlyPayments()
      .then((data) => {
        const source = [
          ["Month", "Cash", "Online"],
          ...data.months.map((month, index) => [
            month,
            data.cash[index] || 0,
            data.online[index] || 0
          ])
        ];

        setDataset(source);
      })
      .catch(console.error);
  }, []);

  const option = useMemo(() => ({
    grid: { top: "10%", bottom: "10%", left: "12%" },
    legend: {
      textStyle: {
        color: theme.palette.text.secondary,
        fontFamily: theme.typography.fontFamily
      }
    },
    color: ["#223388", "rgba(34, 51, 136, 0.8)"],
    barGap: 0,
    barMaxWidth: 64,

    dataset: {
      source: dataset.length
        ? dataset
        : [["Month", "Cash", "Online"]]
    },

    xAxis: {
      type: "category",
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        fontSize: 13,
        fontFamily: "roboto",
        color: theme.palette.text.secondary
      }
    },

    yAxis: {
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: {
        lineStyle: {
          color: theme.palette.text.secondary,
          opacity: 0.15
        }
      },
      axisLabel: {
        fontSize: 13,
        fontFamily: "roboto",
        color: theme.palette.text.secondary
      }
    },

    series: [
      { type: "bar", name: "Cash" },
      { type: "bar", name: "Online" }
    ]
  }), [dataset, theme]);

  return <ReactEcharts style={{ height }} option={option} />;
}
