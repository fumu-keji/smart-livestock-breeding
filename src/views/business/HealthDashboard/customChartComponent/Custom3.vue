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
    color: ["#39AD93", "#0CE7B6", "#057165"],
    tooltip: {},
    legend: {
      data: ["当前状态", "标准值"],
      textStyle: {
        color: "#ffffff",
      },
    },
    radar: {
      indicator: [
        {
          name: "体温",
          max: 100,
        },
        {
          name: "活动量",
          max: 100,
        },
        {
          name: "采食量",
          max: 100,
        },
        {
          name: "饮水量",
          max: 100,
        },
        {
          name: "体重",
          max: 100,
        },
        {
          name: "免疫状态",
          max: 100,
        },
      ],
      axisName: {
        color: "#ffffff",
      },
      splitLine: {
        lineStyle: {
          color: "rgba(255, 255, 255, 0.2)",
        },
      },
      splitArea: {
        areaStyle: {
          color: "rgba(57, 173, 147, 0.1)",
        },
      },
    },
    series: [
      {
        name: "健康指标",
        type: "radar",
        data: [
          {
            value: [92, 88, 95, 90, 93, 96],
            name: "当前状态",
            itemStyle: {
              color: "#0CE7B6",
            },
            areaStyle: {
              color: "rgba(12, 231, 182, 0.3)",
            },
          },
          {
            value: [90, 85, 90, 85, 90, 95],
            name: "标准值",
            itemStyle: {
              color: "#39AD93",
            },
            areaStyle: {
              color: "rgba(57, 173, 147, 0.2)",
            },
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
