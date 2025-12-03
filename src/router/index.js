import { createRouter, createWebHashHistory } from "vue-router";
// 引入模块路由

const routes = [
  {
    path: "/",
    component: () => import("@/components/singleComponent/Skeleton.vue"),
    redirect: { name: "EnvironmentDashboard" },
    children: [
      {
        path: "EnvironmentDashboard",
        name: "EnvironmentDashboard",
        meta: { activeMenuIndex: ""},
        component: () => import("@/views/business/EnvironmentDashboard/EnvironmentDashboard.vue"),
      },
      {
        path: "HealthDashboard",
        name: "HealthDashboard",
        meta: { activeMenuIndex: ""},
        component: () => import("@/views/business/HealthDashboard/HealthDashboard.vue"),
      },
      {
        path: "FeedingDashboard",
        name: "FeedingDashboard",
        meta: { activeMenuIndex: ""},
        component: () => import("@/views/business/FeedingDashboard/FeedingDashboard.vue"),
      },
      {
        path: "TraceabilityDashboard",
        name: "TraceabilityDashboard",
        meta: { activeMenuIndex: ""},
        component: () => import("@/views/business/TraceabilityDashboard/TraceabilityDashboard.vue"),
      },

    ],
  },

];
export const router = createRouter({
    history: createWebHashHistory(),
    routes: routes
});
