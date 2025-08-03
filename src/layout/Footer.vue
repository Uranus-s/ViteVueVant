<!--
 * @Descripttion: 尾部组件
-->
<template>
  <div v-if="route.meta.showTabbar !== false">
    <van-tabbar v-model="active" fixed placeholder safe-area-inset-bottom>
      <van-tabbar-item v-for="(item, index) in tabbarItems" :key="index" :to="item.to" :icon="item.icon">
        <span>{{ item.text }}</span>
      </van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

// 当前路由
const route = useRoute()

// tabbar 配置项
const tabbarItems = [
  {
    text: '首页',
    icon: 'home-o',
    to: '/home'
  },
  {
    text: '我的',
    icon: 'contact-o',
    to: '/my'
  }
]
</script>

<style lang="less" scoped></style>
