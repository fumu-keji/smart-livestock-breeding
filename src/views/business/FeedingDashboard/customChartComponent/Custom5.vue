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
    color: ["#39AD93", "#E67E22", "#3498DB", "#0CE7B6"],
    tooltip: {
      trigger: "axis",
    },
    legend: {
      data: ["饲喂成本", "饲料转化率", "日均消耗"],
      textStyle: {
        color: "#ffffff",
      },
    },
    xAxis: {
      type: "category",
      data: ["1月", "2月", "3月", "4月", "5月", "6月"],
      axisLabel: {
        color: "#ffffff",
      },
      axisLine: {
        lineStyle: {
          color: "#ffffff",
        },
      },
    },
    yAxis: [
      {
        type: "value",
        name: "成本(元)",
        position: "left",
        axisLabel: {
          color: "#ffffff",
        },
        axisLine: {
          lineStyle: {
            color: "#ffffff",
          },
        },
      },
      {
        type: "value",
        name: "转化率(%)",
        min: 0,
        max: 100,
        position: "right",
        axisLabel: {
          color: "#ffffff",
        },
        axisLine: {
          lineStyle: {
            color: "#ffffff",
          },
        },
      },
    ],
    series: [
      {
        name: "饲喂成本",
        type: "line",
        data: [32000, 34000, 31000, 35000, 38000, 36000],
        itemStyle: {
          color: "#057165",
        },
        lineStyle: {
          width: 3,
        },
      },
      {
        name: "饲料转化率",
        type: "line",
        yAxisIndex: 1,
        data: [85, 87, 86, 88, 90, 89],
        itemStyle: {
          color: "#39AD93",
        },
      },
      {
        name: "日均消耗",
        type: "line",
        data: [1100, 1150, 1080, 1200, 1250, 1180],
        itemStyle: {
          color: "#E67E22",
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
