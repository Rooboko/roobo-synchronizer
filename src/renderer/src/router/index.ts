import { createRouter,createWebHashHistory } from "vue-router";
import Home from "@renderer/views/Home.vue";
import ConfigurationsView from "@renderer/views/ConfigurationsView.vue";
import ModsView from "@renderer/views/ModsView.vue";

export default createRouter({
    history:createWebHashHistory(),
    routes:[
        {
            path: '/',
            redirect: '/home' // 当访问根路径时，重定向到/home
        },
        {
            path:"/home",component:Home
        },
        {
            path:"/configs",component:ConfigurationsView
        },
{
            path:"/mods",component:ModsView
        },
    ]
})