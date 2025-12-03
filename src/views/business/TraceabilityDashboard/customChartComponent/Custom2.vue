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
    color: [
      "#39AD93",
      "#0CE7B6",
      "#057165",
      "#4ECDC4",
      "#2ECC71",
      "#27AE60",
      "#16A085",
      "#1ABC9C",
    ],
    tooltip: {
      trigger: "axis",
    },
    radar: {
      indicator: [
        {
          name: "养殖",
          max: 100,
        },
        {
          name: "屠宰",
          max: 100,
        },
        {
          name: "加工",
          max: 100,
        },
        {
          name: "运输",
          max: 100,
        },
        {
          name: "销售",
          max: 100,
        },
      ],
      axisName: {
        color: "#ffffff",
      },
      splitLine: {
        lineStyle: {
          color: "#ffffff",
        },
      },
      splitArea: {
        areaStyle: {
          color: ["rgba(57, 173, 147, 0.1)", "rgba(12, 231, 182, 0.1)"],
        },
      },
    },
    series: [
      {
        name: "溯源流程",
        type: "radar",
        data: [
          {
            value: [95, 88, 92, 85, 90],
            name: "完成度",
          },
        ],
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
