const routes = [

  {
    path: "/login",
    component: () => import("pages/Login/index.vue"),
  },
  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: [{ path: "", component: () => import("pages/IndexPage.vue") }],
  },

  {
    path: "/dashboard",
    component: () => import("pages/Dashboard/index.vue"),
  },
  {
    path: '/post',
    component: () => import('layouts/AdminLayout.vue'),
    children: [
      {
        path: '',
        component: () => import('pages/Post/index.vue'),
      },
      {
        path: ':id',
        component: () => import('pages/Post/[id].vue'),
      }
    ]
  },


  {
    path: "/category",
    component: () => import("layouts/AdminLayout.vue"),
    children: [
      {
        path: "",
        component: () => import("pages/Category/index.vue"),
      },
    ],
  },



];

export default routes;
