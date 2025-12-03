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
    color: ["#0CE7B6", "#39AD93"],
    tooltip: {
      trigger: "axis",
    },
    legend: {
      data: ["体重增长", "饲料转化率"],
      textStyle: {
        color: "#ffffff",
      },
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      data: [
        "第1周",
        "第2周",
        "第3周",
        "第4周",
        "第5周",
        "第6周",
        "第7周",
        "第8周",
      ],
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
        name: "体重增长",
        type: "line",
        data: [12.5, 14.2, 16.8, 18.5, 21.2, 23.8, 26.5, 28.9],
        smooth: true,
        itemStyle: {
          color: "#0CE7B6",
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "rgba(12, 231, 182, 0.3)",
            },
            {
              offset: 1,
              color: "rgba(12, 231, 182, 0.1)",
            },
          ]),
        },
      },
      {
        name: "饲料转化率",
        type: "line",
        data: [2.8, 2.6, 2.4, 2.3, 2.2, 2.1, 2.0, 1.9],
        smooth: true,
        itemStyle: {
          color: "#39AD93",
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
