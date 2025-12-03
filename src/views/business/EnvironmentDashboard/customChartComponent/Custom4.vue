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
    color: ["#FFA726", "#FF7043", "#EF5350", "#39AD93", "#0CE7B6"],
    tooltip: {
      trigger: "item",
      backgroundColor: "rgba(0,0,0,0.8)",
      borderColor: "#39AD93",
      textStyle: {
        color: "#fff",
      },
    },
    legend: {
      orient: "vertical",
      right: "right",
      textStyle: {
        color: "#fff",
      },
    },
    series: [
      {
        name: "预警类型",
        type: "pie",
        radius: "50%",
        data: [
          {
            value: 3,
            name: "温度异常",
          },
          {
            value: 2,
            name: "湿度超标",
          },
          {
            value: 1,
            name: "氨气过高",
          },
          {
            value: 5,
            name: "设备离线",
          },
          {
            value: 2,
            name: "水质异常",
          },
        ],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: "rgba(0, 0, 0, 0.5)",
          },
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
