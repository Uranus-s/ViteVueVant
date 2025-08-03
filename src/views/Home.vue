<template>
  <div>
    <van-cell-group>
      <van-cell v-for="item in items" :key="item.id" :title="item.title" is-link @click="goTo(item.url)" />
    </van-cell-group>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { onMounted } from 'vue';
// import { getAgentList, getAgentLis2t } from '@/api/test';

const router = useRouter()

const items = [
  { id: 1, title: '首页', url: '/' },
  { id: 2, title: '登录页', url: '/login' },
]

function goTo(url) {
  if (url.startsWith('http')) {
    // 外部跳转，打开新窗口（或者用 location.href 当前页面跳转）
    window.open(url, '_blank')
  } else {
    // 内部路由跳转
    router.push(url)
  }
}
</script>

<style scoped></style>
