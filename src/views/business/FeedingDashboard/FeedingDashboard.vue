<template>
  <div id="page_1" class="page_1">
    <flex-component id="flex_1" ref="flex_1" class="flex_1">
      <flex-component id="flex_17" ref="flex_17" class="flex_17">
        <text-component
          id="text_20"
          ref="text_20"
          class="text_20"
          rowAlign="center"
          letterSpacing="5"
          text="智慧畜牧养殖 "
        />
        <text-component
          id="text_21"
          ref="text_21"
          class="text_21"
          rowAlign="center"
          text="养殖环境"
          @click="text21Click"
        />
        <text-component
          id="text_22"
          ref="text_22"
          class="text_22"
          rowAlign="center"
          text="畜禽检测"
          @click="text22Click"
        />
        <text-component
          id="text_23"
          ref="text_23"
          class="text_23"
          rowAlign="center"
          text="饲喂管理"
          @click="text23Click"
        />
        <text-component
          id="text_24"
          ref="text_24"
          class="text_24"
          rowAlign="center"
          text="产品溯源"
          @click="text24Click"
        />
      </flex-component>
      <flex-component id="flex_4" ref="flex_4" class="flex_4">
        <flex-component id="flex_5" ref="flex_5" class="flex_5">
          <normal-component id="normal_1" ref="normal_1" class="normal_1">
            <text-component
              id="text_6"
              ref="text_6"
              class="text_6"
              textIndent="70"
              letterSpacing="3"
              text="采购计划"
            />
            <custom-1 class="custom_1" />
          </normal-component>
          <normal-component id="normal_2" ref="normal_2" class="normal_2">
            <text-component
              id="text_7"
              ref="text_7"
              class="text_7"
              textIndent="70"
              letterSpacing="3"
              text="饲喂执行"
            />
            <custom-2 class="custom_2" />
          </normal-component>
        </flex-component>
        <flex-component id="flex_6" ref="flex_6" class="flex_6">
          <flex-component id="flex_7" ref="flex_7" class="flex_7">
            <flex-component id="flex_8" ref="flex_8" class="flex_8">
              <image-component
                id="image_1"
                ref="image_1"
                class="image_1"
                fit=""
                src="8317001231499302.png"
              />
              <text-component
                id="text_8"
                ref="text_8"
                class="text_8"
                text="今日饲喂量 "
              />
              <text-component
                id="text_9"
                ref="text_9"
                class="text_9"
                text="1250kg"
              />
            </flex-component>
            <flex-component id="flex_9" ref="flex_9" class="flex_9">
              <image-component
                id="image_2"
                ref="image_2"
                class="image_2"
                fit=""
                src="8317001231499302.png"
              />
              <text-component
                id="text_10"
                ref="text_10"
                class="text_10"
                text="库存总量 "
              />
              <text-component
                id="text_11"
                ref="text_11"
                class="text_11"
                text="8500kg"
              />
            </flex-component>
          </flex-component>
          <flex-component id="flex_10" ref="flex_10" class="flex_10">
            <text-component
              id="text_12"
              ref="text_12"
              class="text_12"
              textIndent="70"
              letterSpacing="3"
              text="库存消耗图"
            />
            <custom-3 class="custom_3" />
          </flex-component>
        </flex-component>
        <flex-component id="flex_11" ref="flex_11" class="flex_11">
          <normal-component id="normal_3" ref="normal_3" class="normal_3">
            <text-component
              id="text_13"
              ref="text_13"
              class="text_13"
              textIndent="70"
              letterSpacing="3"
              text="成本分析"
            />
            <custom-4 class="custom_4" />
          </normal-component>
          <normal-component id="normal_4" ref="normal_4" class="normal_4">
            <text-component
              id="text_14"
              ref="text_14"
              class="text_14"
              textIndent="70"
              letterSpacing="3"
              text="核心指标"
            />
            <custom-5 class="custom_5" />
          </normal-component>
        </flex-component>
      </flex-component>
    </flex-component>
  </div>
</template>
<script>
import mixin from "./FeedingDashboard";
import mixinConfig from "./FeedingDashboardConfig";
import Custom5 from "./customChartComponent/Custom5.vue";
import Custom4 from "./customChartComponent/Custom4.vue";
import Custom3 from "./customChartComponent/Custom3.vue";
import Custom2 from "./customChartComponent/Custom2.vue";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "FeedingDashboard",
  components: {
    Custom5,
    Custom4,
    Custom3,
    Custom2,
    Custom1,
  },
  data() {
    return {
      modelOption: {},
    };
  },
  created() {},
  watch: {},
  mounted() {},
  methods: {
    /**
     * 跳转
     */
    text21Click() {
      // 当前页面跳转
      this.$router.push({ name: "EnvironmentDashboard" });
    },

    /**
     * 跳转
     */
    text22Click() {
      // 当前页面跳转
      this.$router.push({ name: "HealthDashboard" });
    },

    /**
     * 跳转
     */
    text23Click() {
      // 当前页面跳转
      this.$router.push({ name: "FeedingDashboard" });
    },

    /**
     * 跳转
     */
    text24Click() {
      // 当前页面跳转
      this.$router.push({ name: "TraceabilityDashboard" });
    },
  },
};
</script>
<style lang="less" scoped>
.page_1 {
  min-width: 1300px;
  height: 100%;
  overflow: auto;
  position: relative;
  background-color: #fff;
  box-sizing: border-box;
  overflow: auto;
  .flex_1 {
    background-color: rgba(28, 48, 69, 1);
    align-items: flex-start;
    background-image: url(https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-07-11/8307261212459043.png);
    display: flex;
    box-sizing: border-box;
    justify-content: flex-start;
    align-content: flex-start;
    flex-wrap: wrap;
    width: 100%;
    background-size: 100% 100%;
    background-position: center;
    background-repeat: no-repeat;
    height: 100%;
    .flex_17 {
      align-content: flex-start;
      align-items: center;
      flex-wrap: nowrap;
      display: flex;
      width: 100%;
      box-sizing: border-box;
      position: relative;
      justify-content: center;
      height: 75px;
      .text_20 {
        padding: 0px 0px 15px 0px;
        color: #ffffff;
        background-image: url(https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-07-15/8307970802712611.png);
        display: flex;
        box-sizing: border-box;
        font-style: italic;
        width: 748px;
        font-size: 40px;
        background-size: 100% 100%;
        background-position: center;
        background-repeat: no-repeat;
        font-weight: bolder;
        height: 100%;
      }
      .text_21 {
        padding: 0px 0px 4px 0px;
        color: #e9fff8;
        background-image: url(https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-09-02/8316846061125670.png);
        display: flex;
        box-sizing: border-box;
        right: calc(50% + 300px);
        padding-bottom: 4px;
        top: 35px;
        left: 250px;
        width: 203px;
        background-size: 100% 100%;
        font-size: 18px;
        background-position: center;
        position: absolute;
        text-shadow: 0px 3px 6px #94614b;
        background-repeat: no-repeat;
        font-weight: bolder;
        height: 65px;
      }
      .text_22 {
        padding: 0px 0px 4px 0px;
        color: #e9fff8;
        background-image: url(https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-09-02/8316846061125670.png);
        display: flex;
        box-sizing: border-box;
        right: calc(50% + 300px);
        padding-bottom: 4px;
        top: 35px;
        width: 203px;
        font-size: 18px;
        background-size: 100% 100%;
        position: absolute;
        background-position: center;
        background-repeat: no-repeat;
        text-shadow: 0px 3px 6px #94614b;
        font-weight: bolder;
        height: 65px;
      }
      .text_23 {
        padding: 0px 0px 4px 0px;
        color: #e9fff8;
        background-image: url(https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-09-02/8316846071611430.png);
        display: flex;
        box-sizing: border-box;
        padding-bottom: 4px;
        top: 35px;
        left: calc(50% + 300px);
        width: 203px;
        font-size: 18px;
        background-size: 100% 100%;
        position: absolute;
        background-position: center;
        background-repeat: no-repeat;
        text-shadow: 0px 3px 6px #94614b;
        font-weight: bolder;
        height: 65px;
      }
      .text_24 {
        padding: 0px 0px 4px 0px;
        color: #e9fff8;
        background-image: url(https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-09-02/8316846071611430.png);
        display: flex;
        box-sizing: border-box;
        right: 250px;
        padding-bottom: 4px;
        top: 35px;
        width: 203px;
        font-size: 18px;
        background-size: 100% 100%;
        position: absolute;
        background-position: center;
        background-repeat: no-repeat;
        text-shadow: 0px 3px 6px #94614b;
        font-weight: bolder;
        height: 65px;
      }
    }
    .flex_4 {
      align-content: flex-start;
      padding: 30px 35px 0px 35px;
      align-items: flex-start;
      flex-wrap: nowrap;
      display: flex;
      width: 100%;
      box-sizing: border-box;
      justify-content: flex-start;
      height: calc(100% - 75px);
      .flex_5 {
        align-content: flex-start;
        padding: 0px 0px 40px 0px;
        align-items: flex-start;
        flex-wrap: wrap;
        display: flex;
        width: calc(50% - 355px);
        box-sizing: border-box;
        justify-content: flex-start;
        height: 100%;
        .normal_1 {
          width: 100%;
          background-color: rgba(255, 255, 255, 0.1);
          margin: 0px 0px 16px 0px;
          box-sizing: border-box;
          height: calc(50% - 8px);
          .text_6 {
            padding: 4px 0px 0px 0px;
            margin: 0px 0px 10px 0px;
            color: #ffffff;
            background-image: url(https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-07-15/8308014486388770.png);
            display: flex;
            box-sizing: border-box;
            width: 100%;
            background-size: 100% 100%;
            font-size: 18px;
            background-position: center;
            background-repeat: no-repeat;
            font-weight: bolder;
            height: 40px;
          }
          .custom_1 {
            width: 100%;
            box-sizing: border-box;
            height: calc(100% - 50px);
          }
        }
        .normal_2 {
          width: 100%;
          background-color: rgba(255, 255, 255, 0.1);
          margin: 0px 0px 16px 0px;
          box-sizing: border-box;
          height: calc(50% - 8px);
          .text_7 {
            padding: 4px 0px 0px 0px;
            margin: 0px 0px 10px 0px;
            color: #ffffff;
            background-image: url(https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-07-15/8308014486388770.png);
            display: flex;
            box-sizing: border-box;
            width: 100%;
            background-size: 100% 100%;
            font-size: 18px;
            background-position: center;
            background-repeat: no-repeat;
            font-weight: bolder;
            height: 40px;
          }
          .custom_2 {
            width: 100%;
            box-sizing: border-box;
            height: calc(100% - 50px);
          }
        }
      }
      .flex_6 {
        align-content: flex-start;
        padding: 0px 0px 60px 0px;
        margin: 0px 30px 0px 30px;
        align-items: flex-start;
        flex-wrap: nowrap;
        flex-direction: column;
        display: flex;
        width: 650px;
        box-sizing: border-box;
        justify-content: flex-start;
        height: 100%;
        .flex_7 {
          padding: 5px 10px 5px 10px;
          background-color: rgba(255, 255, 255, 0.1);
          margin: 0px 0px 30px 0px;
          align-items: flex-start;
          display: flex;
          box-sizing: border-box;
          justify-content: center;
          align-content: flex-start;
          flex-wrap: nowrap;
          gap: 25px;
          width: 100%;
          height: 235px;
          .flex_8 {
            align-items: center;
            flex-direction: column;
            background-image: url(https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-07-15/8308016652746786.png);
            display: flex;
            box-sizing: border-box;
            justify-content: center;
            align-content: flex-start;
            flex-wrap: nowrap;
            gap: 5px;
            width: 50%;
            background-size: 100% 100%;
            background-position: center;
            background-repeat: no-repeat;
            height: 100%;
            .image_1 {
              box-sizing: border-box;
              height: 100px;
            }
            .text_8 {
              font-size: 18px;
              box-sizing: border-box;
              color: #ffffff;
              display: flex;
            }
            .text_9 {
              color: #0ce7b6;
              display: flex;
              box-sizing: border-box;
              font-size: 28px;
              font-style: italic;
              font-weight: bolder;
            }
          }
          .flex_9 {
            align-items: center;
            flex-direction: column;
            background-image: url(https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-07-15/8308016652746786.png);
            display: flex;
            box-sizing: border-box;
            justify-content: center;
            align-content: flex-start;
            flex-wrap: nowrap;
            gap: 5px;
            width: 50%;
            background-size: 100% 100%;
            background-position: center;
            background-repeat: no-repeat;
            height: 100%;
            .image_2 {
              box-sizing: border-box;
              height: 100px;
            }
            .text_10 {
              font-size: 18px;
              box-sizing: border-box;
              color: #ffffff;
              display: flex;
            }
            .text_11 {
              color: #0ce7b6;
              display: flex;
              box-sizing: border-box;
              font-size: 28px;
              font-style: italic;
              font-weight: bolder;
            }
          }
        }
        .flex_10 {
          align-content: flex-start;
          background-color: rgba(255, 255, 255, 0.1);
          align-items: flex-start;
          flex-wrap: nowrap;
          flex-direction: column;
          flex: 1;
          display: flex;
          width: 100%;
          box-sizing: border-box;
          justify-content: flex-start;
          height: 200px;
          .text_12 {
            padding: 4px 0px 0px 0px;
            margin: 0px 0px 10px 0px;
            color: #ffffff;
            background-image: url(https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-07-15/8308014486388770.png);
            display: flex;
            box-sizing: border-box;
            width: 100%;
            background-size: 100% 100%;
            font-size: 18px;
            background-position: center;
            background-repeat: no-repeat;
            font-weight: bolder;
            height: 40px;
          }
          .custom_3 {
            width: 100%;
            box-sizing: border-box;
            height: calc(100% - 50px);
          }
        }
      }
      .flex_11 {
        align-content: flex-start;
        padding: 0px 0px 40px 0px;
        align-items: flex-start;
        flex-wrap: nowrap;
        flex-direction: column;
        display: flex;
        width: calc(50% - 355px);
        box-sizing: border-box;
        justify-content: flex-start;
        height: 100%;
        .normal_3 {
          width: 100%;
          background-color: rgba(255, 255, 255, 0.1);
          margin: 0px 0px 30px 0px;
          box-sizing: border-box;
          height: 235px;
          .text_13 {
            padding: 4px 0px 0px 0px;
            margin: 0px 0px 10px 0px;
            color: #ffffff;
            background-image: url(https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-07-15/8308014486388770.png);
            display: flex;
            box-sizing: border-box;
            width: 100%;
            background-size: 100% 100%;
            font-size: 18px;
            background-position: center;
            background-repeat: no-repeat;
            font-weight: bolder;
            height: 40px;
          }
          .custom_4 {
            width: 100%;
            box-sizing: border-box;
            height: calc(100% - 50px);
          }
        }
        .normal_4 {
          width: 100%;
          background-color: rgba(255, 255, 255, 0.1);
          margin: 0px 0px 16px 0px;
          box-sizing: border-box;
          flex: 1;
          .text_14 {
            padding: 4px 0px 0px 0px;
            margin: 0px 0px 10px 0px;
            color: #ffffff;
            background-image: url(https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-07-15/8308014486388770.png);
            display: flex;
            box-sizing: border-box;
            width: 100%;
            background-size: 100% 100%;
            font-size: 18px;
            background-position: center;
            background-repeat: no-repeat;
            font-weight: bolder;
            height: 40px;
          }
          .custom_5 {
            width: 100%;
            box-sizing: border-box;
            height: calc(100% - 50px);
          }
        }
      }
    }
  }
}
</style>
