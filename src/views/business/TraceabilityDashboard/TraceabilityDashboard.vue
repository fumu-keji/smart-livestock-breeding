<template>
  <div id="page_1" class="page_1">
    <flex-component id="flex_1" ref="flex_1" class="flex_1">
      <flex-component id="flex_13" ref="flex_13" class="flex_13">
        <text-component
          id="text_25"
          ref="text_25"
          class="text_25"
          rowAlign="center"
          letterSpacing="5"
          text="智慧畜牧养殖 "
        />
        <text-component
          id="text_29"
          ref="text_29"
          class="text_29"
          rowAlign="center"
          text="养殖环境"
          @click="text29Click"
        />
        <text-component
          id="text_27"
          ref="text_27"
          class="text_27"
          rowAlign="center"
          text="畜禽检测"
          @click="text27Click"
        />
        <text-component
          id="text_26"
          ref="text_26"
          class="text_26"
          rowAlign="center"
          text="饲喂管理"
          @click="text26Click"
        />
        <text-component
          id="text_28"
          ref="text_28"
          class="text_28"
          rowAlign="center"
          text="产品溯源"
          @click="text28Click"
        />
      </flex-component>
      <flex-component id="flex_4" ref="flex_4" class="flex_4">
        <flex-component id="flex_5" ref="flex_5" class="flex_5">
          <normal-component id="normal_1" ref="normal_1" class="normal_1">
            <text-component
              id="text_8"
              ref="text_8"
              class="text_8"
              textIndent="70"
              letterSpacing="3"
              text="溯源查询"
            />
            <normal-component id="normal_2" ref="normal_2" class="normal_2">
              <normal-component id="normal_3" ref="normal_3" class="normal_3">
                <text-component
                  id="text_9"
                  ref="text_9"
                  class="text_9"
                  text="批次号："
                />
                <input-component
                  ref="input_1"
                  id="input_1"
                  class="input_1"
                  placeholder="请输入批次号"
                  v-model="modelOption.input_1"
                />
              </normal-component>
              <normal-component id="normal_4" ref="normal_4" class="normal_4">
                <text-component
                  id="text_10"
                  ref="text_10"
                  class="text_10"
                  text="二维码："
                />
                <input-component
                  ref="input_2"
                  id="input_2"
                  class="input_2"
                  placeholder="请扫描二维码"
                  v-model="modelOption.input_2"
                />
              </normal-component>
              <normal-component id="normal_5" ref="normal_5" class="normal_5">
                <text-component
                  id="text_11"
                  ref="text_11"
                  class="text_11"
                  text="产品名称："
                />
                <select-component
                  ref="select_1"
                  id="select_1"
                  class="select_1"
                  placeholder="请选择产品"
                  :compReadonly="false"
                  v-model="modelOption.select_1"
                  :optionItem="select1OptionItemsList"
                />
              </normal-component>
            </normal-component>
          </normal-component>
          <normal-component id="normal_6" ref="normal_6" class="normal_6">
            <text-component
              id="text_12"
              ref="text_12"
              class="text_12"
              textIndent="70"
              letterSpacing="3"
              text="查询结果"
            />
            <custom-1 class="custom_1" />
          </normal-component>
        </flex-component>
        <flex-component id="flex_6" ref="flex_6" class="flex_6">
          <flex-component id="flex_7" ref="flex_7" class="flex_7">
            <flex-component id="flex_9" ref="flex_9" class="flex_9">
              <image-component
                id="image_2"
                ref="image_2"
                class="image_2"
                fit=""
                src="8317001231499302.png"
              />
              <text-component
                id="text_15"
                ref="text_15"
                class="text_15"
                text="合格率"
              />
              <text-component
                id="text_16"
                ref="text_16"
                class="text_16"
                text="96.8%"
              />
            </flex-component>
            <flex-component id="flex_8" ref="flex_8" class="flex_8">
              <image-component
                id="image_1"
                ref="image_1"
                class="image_1"
                fit=""
                src="8317001231499302.png"
              />
              <text-component
                id="text_13"
                ref="text_13"
                class="text_13"
                text="溯源批次"
              />
              <text-component
                id="text_14"
                ref="text_14"
                class="text_14"
                text="1,258"
              />
            </flex-component>
          </flex-component>
          <flex-component id="flex_10" ref="flex_10" class="flex_10">
            <text-component
              id="text_17"
              ref="text_17"
              class="text_17"
              textIndent="70"
              letterSpacing="3"
              text="流程追踪"
            />
            <custom-2 class="custom_2" />
          </flex-component>
        </flex-component>
        <flex-component id="flex_11" ref="flex_11" class="flex_11">
          <normal-component id="normal_7" ref="normal_7" class="normal_7">
            <text-component
              id="text_18"
              ref="text_18"
              class="text_18"
              textIndent="70"
              letterSpacing="3"
              text="质量检测"
            />
            <custom-3 class="custom_3" />
          </normal-component>
          <normal-component id="normal_8" ref="normal_8" class="normal_8">
            <text-component
              id="text_19"
              ref="text_19"
              class="text_19"
              textIndent="70"
              letterSpacing="3"
              text="监管信息"
            />
            <custom-4 class="custom_4" />
          </normal-component>
        </flex-component>
      </flex-component>
    </flex-component>
  </div>
</template>
<script>
import mixin from "./TraceabilityDashboard";
import mixinConfig from "./TraceabilityDashboardConfig";
import Custom4 from "./customChartComponent/Custom4.vue";
import Custom3 from "./customChartComponent/Custom3.vue";
import Custom2 from "./customChartComponent/Custom2.vue";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "TraceabilityDashboard",
  components: {
    Custom4,
    Custom3,
    Custom2,
    Custom1,
  },
  data() {
    return {
      modelOption: {
        input_1: "",
        input_2: "",
        select_1: "",
      },
    };
  },
  created() {},
  watch: {},
  mounted() {},
  methods: {
    /**
     * 跳转
     */
    text29Click() {
      // 当前页面跳转
      this.$router.push({ name: "EnvironmentDashboard" });
    },

    /**
     * 跳转
     */
    text27Click() {
      // 当前页面跳转
      this.$router.push({ name: "HealthDashboard" });
    },

    /**
     * 跳转
     */
    text26Click() {
      // 当前页面跳转
      this.$router.push({ name: "FeedingDashboard" });
    },

    /**
     * 跳转
     */
    text28Click() {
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
    .flex_13 {
      align-content: flex-start;
      align-items: center;
      flex-wrap: nowrap;
      display: flex;
      width: 100%;
      box-sizing: border-box;
      position: relative;
      justify-content: center;
      height: 75px;
      .text_25 {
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
      .text_29 {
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
      .text_27 {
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
      .text_26 {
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
      .text_28 {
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
          .text_8 {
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
          .normal_2 {
            padding: 10px;
            box-sizing: border-box;
            .normal_3 {
              margin: 0px 0px 15px 0px;
              box-sizing: border-box;
              margin-bottom: 15px;
              .text_9 {
                margin-right: 10px;
                margin: 0px 10px 0px 0px;
                color: #ffffff;
                display: flex;
                font-size: 14px;
                box-sizing: border-box;
              }
              .input_1 {
                width: 100%;
                overflow-x: hidden;
                box-sizing: border-box;
                overflow-y: hidden;
              }
            }
            .normal_4 {
              margin: 0px 0px 15px 0px;
              box-sizing: border-box;
              margin-bottom: 15px;
              .text_10 {
                margin-right: 10px;
                margin: 0px 10px 0px 0px;
                color: #ffffff;
                display: flex;
                font-size: 14px;
                box-sizing: border-box;
              }
              .input_2 {
                width: 100%;
                overflow-x: hidden;
                box-sizing: border-box;
                overflow-y: hidden;
              }
            }
            .normal_5 {
              margin: 0px 0px 15px 0px;
              box-sizing: border-box;
              margin-bottom: 15px;
              .text_11 {
                margin-right: 10px;
                margin: 0px 10px 0px 0px;
                color: #ffffff;
                display: flex;
                font-size: 14px;
                box-sizing: border-box;
              }
              .select_1 {
                overflow-x: hidden;
                box-sizing: border-box;
                overflow-y: hidden;
              }
            }
          }
        }
        .normal_6 {
          width: 100%;
          background-color: rgba(255, 255, 255, 0.1);
          margin: 0px 0px 16px 0px;
          box-sizing: border-box;
          height: calc(50% - 8px);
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
          .custom_1 {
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
            .text_15 {
              font-size: 18px;
              box-sizing: border-box;
              color: #ffffff;
              display: flex;
            }
            .text_16 {
              color: #39ad93;
              display: flex;
              box-sizing: border-box;
              font-size: 28px;
              font-style: italic;
              font-weight: bolder;
            }
          }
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
            .text_13 {
              font-size: 18px;
              box-sizing: border-box;
              color: #ffffff;
              display: flex;
            }
            .text_14 {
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
          .text_17 {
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
        .normal_7 {
          width: 100%;
          background-color: rgba(255, 255, 255, 0.1);
          margin: 0px 0px 30px 0px;
          box-sizing: border-box;
          height: 235px;
          .text_18 {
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
        .normal_8 {
          width: 100%;
          background-color: rgba(255, 255, 255, 0.1);
          margin: 0px 0px 16px 0px;
          box-sizing: border-box;
          flex: 1;
          .text_19 {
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
      }
    }
  }
}
</style>
