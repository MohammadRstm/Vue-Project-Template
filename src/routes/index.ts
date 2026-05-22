import Landing from "@/views/Landing.vue";
import Login from "@/views/Login.vue";
import Signup from "@/views/Signup.vue";
import { createRouter, createWebHashHistory } from "vue-router";


const router = createRouter({
    history: createWebHashHistory(import.meta.env.BASE_URL),
    routes:[
        {
            name:"login",
            path: "/",
            component:Login
        },
        {
            name:"Home",
            path:"/home",
            component:Landing
        },
        {
            name:"Signup",
            path:"/signup",
            component:Signup
        }
    ]
});

export default router;