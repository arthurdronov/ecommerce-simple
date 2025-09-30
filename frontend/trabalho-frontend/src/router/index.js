import { createRouter, createWebHistory } from "vue-router";

import ClientPage from "@/components/ClientPage.vue";
import HomePage from "@/components/HomePage.vue"
import AdminPage from "@/components/AdminPage.vue";

const routes = [
    {
        path: "/Produtos",
        name: "Produtos",
        component: ClientPage
    },
    {
        path: "/",
        name: "Home",
        component: HomePage
    },
    {
        path: "/Admin",
        name: "Admin",
        component: AdminPage
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router