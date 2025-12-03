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
    color: ["#39AD93", "#0CE7B6", "#057165", "#2E8B7E", "#48D1CC", "#20B2AA"],
    tooltip: {
      trigger: "item",
    },
    series: [
      {
        name: "品种分布",
        type: "pie",
        radius: "60%",
        center: ["50%", "50%"],
        label: {
          show: true,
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
            value: 3580,
            name: "长白猪",
          },
          {
            value: 2850,
            name: "大白猪",
          },
          {
            value: 2200,
            name: "杜洛克",
          },
          {
            value: 1950,
            name: "皮特兰",
          },
          {
            value: 1200,
            name: "汉普夏",
          },
          {
            value: 800,
            name: "其他",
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
