<template>
  <router-view />
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router'
import { computed } from 'vue'

const router = useRouter()
const route = useRoute()

// 首页不显示返回按钮，其他页面显示
const showBack = computed(() => route.path !== '/')

// 读取当前路由的 meta.title
const title = computed(() => route.meta.title || 'ViteVueVant')

function onClickLeft() {
  router.back()
}
</script>