import { useEffect, useState, useMemo } from "react";
import { useTheme } from "@mui/material/styles";
import ReactEcharts from "echarts-for-react";
import { getMonthlyEvents } from "../../../../api/Consumer";
import { use } from "react";

const getWeeklyCounts = (events = []) => {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const counts = Array(7).fill(0);

  events.forEach(event => {
    const date = new Date(event.date);
    const dayIndex = date.getDay();
    counts[dayIndex]++;
  });

  return [
    counts[1], // Mon
    counts[2], // Tue
    counts[3], // Wed
    counts[4], // Thu
    counts[5], // Fri
    counts[6], // Sat
    counts[0], // Sun
  ];
};


export default function LineChart({ height, color = [] }) {

  const [events, setEvents] = useState({ thisMonth: [], lastMonth: [] });
  const theme = useTheme();

  useEffect(() => {
    getMonthlyEvents().then((data) => {
      setEvents(data);
    });
  }, []);

  const thisMonthData = useMemo(
    () => getWeeklyCounts(events.thisMonth),
    [events.thisMonth]
  );

  const lastMonthData = useMemo(
    () => getWeeklyCounts(events.lastMonth),
    [events.lastMonth]
  );

  const option = {
    grid: { top: "10%", bottom: "10%", left: "12%", right: "5%" },
    legend: {
      itemGap: 20,
      icon: "circle",
      textStyle: {
        fontSize: 13,
        color: theme.palette.text.secondary,
        fontFamily: theme.typography.fontFamily
      }
    },
    label: {
      fontSize: 13,
      color: theme.palette.text.secondary,
      fontFamily: theme.typography.fontFamily
    },
    xAxis: {
      type: "category",
      data: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        fontSize: 14,
        fontFamily: "roboto",
        color: theme.palette.text.secondary
      }
    },
    yAxis: {
      type: "value",
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: {
        lineStyle: { color: theme.palette.text.secondary, opacity: 0.15 }
      },
      axisLabel: { color: theme.palette.text.secondary, fontSize: 13, fontFamily: "roboto" }
    },
    series: [
      {
        data: thisMonthData || [],
        type: "line",
        stack: "This month",
        name: "This month",
        smooth: true,
        symbolSize: 4,
        lineStyle: { width: 4 },
        color: "rgba(34, 51, 136, 0.8)"
      },
      {
        data: lastMonthData || [],
        type: "line",
        stack: "Last month",
        name: "Last month",
        smooth: true,
        symbolSize: 4,
        lineStyle: { width: 4 },
        color: "#223388"
      }
    ]
  };

  return <ReactEcharts style={{ height: height }} option={{ ...option, color: [...color] }} />;
}
