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
    color: ["#FF9800", "#F44336", "#39AD93", "#0CE7B6", "#057165"],
    tooltip: {
      trigger: "item",
    },
    series: [
      {
        name: "风险等级",
        type: "pie",
        radius: ["40%", "70%"],
        avoidLabelOverlap: false,
        label: {
          show: true,
          position: "outside",
          color: "#ffffff",
        },
        labelLine: {
          show: true,
          lineStyle: {
            color: "#ffffff",
          },
        },
        data: [
          {
            value: 85,
            name: "低风险",
          },
          {
            value: 42,
            name: "中风险",
          },
          {
            value: 18,
            name: "高风险",
          },
          {
            value: 95,
            name: "正常",
          },
          {
            value: 12,
            name: "观察中",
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
