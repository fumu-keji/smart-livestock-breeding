<template>
  <echart-render
    ref="renderRef"
    :options="renderOptions"
    :chartModel="renderModel"
  />
</template>
<script setup>
import { ref, useAttrs, onMounted } from "vue";
import * as echarts from "echarts/core";
const attrs = useAttrs();
let renderRef = ref(null);
let renderOptions = ref(null);
let renderModel = ref("");
onMounted(() => {
  initChart();
});
function initChart() {
  let optionRow = {
    color: ["#39AD93", "#0CE7B6", "#4DD0C4", "#26A69A", "#00897B", "#00695C"],
    tooltip: {
      trigger: "axis",
      backgroundColor: "rgba(0,0,0,0.8)",
      borderColor: "#39AD93",
      textStyle: {
        color: "#fff",
      },
    },
    legend: {
      data: ["环境达标率", "设备在线率"],
      textStyle: {
        color: "#fff",
      },
      top: 10,
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      data: ["1日", "5日", "10日", "15日", "20日", "25日", "30日"],
      axisLine: {
        lineStyle: {
          color: "#39AD93",
        },
      },
      axisLabel: {
        color: "#fff",
      },
    },
    yAxis: {
      type: "value",
      name: "百分比(%)",
      nameTextStyle: {
        color: "#fff",
      },
      axisLine: {
        lineStyle: {
          color: "#39AD93",
        },
      },
      axisLabel: {
        color: "#fff",
      },
      splitLine: {
        lineStyle: {
          color: "rgba(57, 173, 147, 0.2)",
        },
      },
    },
    series: [
      {
        name: "环境达标率",
        type: "line",
        smooth: true,
        data: [92, 94, 91, 95, 93, 96, 97],
        lineStyle: {
          width: 3,
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "rgba(57, 173, 147, 0.4)",
            },
            {
              offset: 1,
              color: "rgba(57, 173, 147, 0.1)",
            },
          ]),
        },
      },
      {
        name: "设备在线率",
        type: "line",
        smooth: true,
        data: [88, 90, 92, 89, 94, 93, 95],
        lineStyle: {
          width: 3,
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "rgba(12, 231, 182, 0.4)",
            },
            {
              offset: 1,
              color: "rgba(12, 231, 182, 0.1)",
            },
          ]),
        },
      },
    ],
  };
  if (optionRow) {
    renderOptions.value = optionRow;
    renderModel.value = attrs.darkModel ? "dark" : "light";
    renderRef.value.initRenderChart();
  }
}
defineExpose({
  initChart,
});
</script>
