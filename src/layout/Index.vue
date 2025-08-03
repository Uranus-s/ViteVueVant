<!--
 * @Descripttion: 布局组件
-->
<template>
  <div class="app-container">
    <!-- 头部 页头 -->
    <Head />
    <!-- 内容区域 -->
    <div class="app-content">
      <router-view v-slot="{ Component, route }">
        <transition enter-active-class="animate__animated animate__fadeIn" mode="out-in">
          <keep-alive :max="10" v-if="route.meta.keepAlive !== false">
            <component :is="Component" :key="route.fullPath" />
          </keep-alive>
          <component v-else :is="Component" :key="route.path" />
        </transition>
      </router-view>
    </div>
    <!-- 尾部 tabbar -->
    <Footer />
  </div>
</template>

<script setup>
import Head from './Head.vue';
import Footer from './Footer.vue';
</script>

<style lang="less" scoped></style>
