# 📱 Vue3 + Vite + Vant4 移动端项目

本项目是一个基于 Vue 3、Vite 构建的移动端项目，使用了 Vant 4 UI 组件库，适合构建 H5 页面或 WebView 内嵌应用。支持模块化开发、高性能构建和良好的用户体验。

---

## 🛠 技术栈

| 技术         | 说明                |
| ---------- | ----------------- |
| Vue 3      | 渐进式 JavaScript 框架 |
| Vite       | 快速构建工具，支持热更新与打包   |
| Vant 4     | 移动端组件库            |
| Pinia      | 状态管理方案            |
| Vue Router | 路由管理              |
| Axios      | 请求库，用于与后端交互       |

---

## 📁 项目结构

```csharp
├── public/                  # 公共资源文件
├── src/
│   ├── assets/             # 静态资源（图片等）
│   ├── components/         # 公共组件
│   ├── views/              # 页面组件
│   ├── router/             # 路由配置
│   ├── store/              # 状态管理（Pinia）（未实现）
│   ├── utils/              # 工具函数
│   ├── api/                # API 请求封装
│   ├── App.vue             # 应用根组件
│   └── main.ts             # 项目入口文件
├── vite.config.ts          # Vite 配置
├── package.json            # 项目信息及依赖
└── README.md               # 项目说明文档
```

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 本地运行

```bash
npm run dev
```

## 🔧 路由配置说明（`src/router/index.ts`）

```js
import { createRouter, createWebHistory } from 'vue-router'
// 移动端首页一般不做懒加载
import Layout from '@/layout/Index.vue';

const routes = [
  {
    path: '/',
    component: Layout,
    redirect: '/home',
    children: [
      // 首页
      {
        path: 'home',
        name: 'Home',
        meta: {
          title: '首页',
          keepAlive: true,
          showTabbar: true,
          showHeader: true
        },
        component: () => import('@/views/Home.vue')
      },
    ]
  },

  // ==== 登录页 ====
  {
    path: '/login',
    name: 'login',
    meta: { title: '登录', showTabbar: false },
    component: () => import('@/views/Login.vue')
  },

  // ==== 404 页面 ====
  {
    path: '/:pathMatch(.*)*',
    name: '404',
    meta: { title: '页面未找到', showTabbar: false },
    component: () => import('@/views/404.vue')
  }
];

const router = createRouter({
  history: createWebHistory(), // hash 模式用 createWebHashHistory()
  routes
})

export default router

```

## 🌐 接口封装示例

> `/utils/request.js`封装Axios
> 
> `/api/baseRequest.js` 基础请求方式 get、post、put、del、postReq（content-type封装）、binaryReq（响应体arraybuffer）、blobReq（响应体blob）

```js
-- src/api/test.js
/*
 * @Descripttion: 测试api
 */
import { get } from '@/api/baseRequest';

export function getAgentList(params) {
  return get('/agent/list', params);
}

export function getAgentLis2t(params) {
  return get('/agent/list', params, { showLoading: false, showToast: false });
}


```

```js
-- src/api/index.js
/*
 * @Descripttion: api 集中管理 调用使用 import API from '@/api'  API.xxx[该模块名标识].xxx[接口名] 方式统一调用 保证代码风格统一
 */

import * as testAPI from './test';

const API = {
  test: { ...testAPI },
  // 其他模块..
};

export default API;


```

## 其他建议

- 使用 `rem` + `postcss-pxtorem` 实现移动端适配；

- 页面使用 `views/` 管理，组件放入 `components/`；

- API 请求统一封装，方便后续维护；

- 建议使用 `keep-alive` 做路由缓存处理。