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
    color: ["#39AD93", "#0CE7B6", "#057165", "#2ECC71", "#16A085", "#27AE60"],
    tooltip: {
      trigger: "axis",
    },
    legend: {
      data: ["玉米", "豆粕", "麦麸", "鱼粉", "预混料"],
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
    yAxis: {
      type: "value",
      axisLabel: {
        color: "#ffffff",
      },
      axisLine: {
        lineStyle: {
          color: "#ffffff",
        },
      },
      splitLine: {
        lineStyle: {
          color: "rgba(255, 255, 255, 0.1)",
        },
      },
    },
    series: [
      {
        name: "玉米",
        type: "line",
        stack: "Total",
        areaStyle: {},
        data: [420, 432, 401, 434, 490, 430],
      },
      {
        name: "豆粕",
        type: "line",
        stack: "Total",
        areaStyle: {},
        data: [220, 182, 191, 234, 290, 230],
      },
      {
        name: "麦麸",
        type: "line",
        stack: "Total",
        areaStyle: {},
        data: [150, 232, 201, 154, 190, 210],
      },
      {
        name: "鱼粉",
        type: "line",
        stack: "Total",
        areaStyle: {},
        data: [98, 77, 101, 99, 90, 85],
      },
      {
        name: "预混料",
        type: "line",
        stack: "Total",
        areaStyle: {},
        data: [80, 85, 90, 95, 100, 105],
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
