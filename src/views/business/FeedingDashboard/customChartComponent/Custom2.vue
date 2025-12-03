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
    color: ["#39AD93", "#E67E22", "#3498DB"],
    tooltip: {
      trigger: "axis",
    },
    legend: {
      data: ["计划量", "实际量", "完成率"],
      textStyle: {
        color: "#ffffff",
      },
    },
    xAxis: {
      type: "category",
      data: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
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
        name: "饲喂量(kg)",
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
      {
        type: "value",
        name: "完成率(%)",
        max: 100,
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
        name: "计划量",
        type: "bar",
        data: [200, 220, 210, 230, 225, 215, 210],
        itemStyle: {
          color: "#39AD93",
        },
      },
      {
        name: "实际量",
        type: "bar",
        data: [190, 215, 205, 220, 218, 210, 200],
        itemStyle: {
          color: "#0CE7B6",
        },
      },
      {
        name: "完成率",
        type: "line",
        yAxisIndex: 1,
        data: [95, 98, 98, 96, 97, 98, 95],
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
