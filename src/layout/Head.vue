<!--
 * @Descripttion: 头部组件
-->
<template>
  <div v-if="route.meta.showHeader !== false">
    <van-nav-bar :title="String(route.meta.title || '广东省交通执法')" :left-arrow="showBack" @click-left="onClickLeft" fixed
      safe-area-inset-top placeholder>
    </van-nav-bar>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

// 判断是否显示返回按钮
const showBack = computed(() => {
  // 你可以根据路由的 name 或 path 判断
  const noBackRoutes = ['/', '/home'] // 这些页面不显示返回
  return !noBackRoutes.includes(route.name) && !noBackRoutes.includes(route.path)
})

// 返回逻辑
const onClickLeft = () => {
  if (history.length > 1) {
    history.back()
  } else {
    window.close()
  }
}
</script>

<style lang="less" scoped>
.head-warp {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
}

.result-section {
  width: 100%;
  max-width: 400px;
  margin: 24px auto 0 auto;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px #f0f1f2;
  padding: 16px;
}

.result-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: bold;
  margin-bottom: 12px;
}

.result-title {
  font-size: 16px;
}

.result-count {
  color: #3177EC;
  font-size: 14px;
}

.result-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.result-item {
  border: 1px solid #f0f1f2;
  border-radius: 6px;
  padding: 12px;
  background: #fafbfc;
}

.item-row {
  display: flex;
  margin-bottom: 4px;
}

.label {
  color: #888;
  min-width: 64px;
}

.value {
  color: #333;
}
</style>
