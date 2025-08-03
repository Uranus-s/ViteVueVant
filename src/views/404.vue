<template>
    <div class="not-found">
      <!-- <img class="not-found-image" src="@/assets/404.svg" alt="404" /> -->
      <h1 class="title">页面未找到</h1>
      <p class="desc">抱歉，您访问的页面不存在或已被删除。</p>
      <van-button type="primary" class="btn" @click="goHome">返回首页</van-button>
    </div>
  </template>
  
  <script setup>
  import { useRouter } from 'vue-router'
  
  const router = useRouter()
  
  const goHome = () => {
    router.replace('/home')
  }
  </script>
  
  <style scoped>
  .not-found {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100vh;
    text-align: center;
    background-color: #ffffff;
    color: rgba(49, 119, 236, 1.00);
    padding: 20px;
    box-sizing: border-box;
  }
  
  .not-found-image {
    width: 60%;
    max-width: 300px;
    margin-bottom: 30px;
  }
  
  .title {
    font-size: 24px;
    font-weight: bold;
    margin: 0;
  }
  
  .desc {
    font-size: 14px;
    margin: 10px 0 20px;
    color: #666;
  }
  
  .btn {
    width: 60%;
    background-color: rgba(49, 119, 236, 1.00);
    border: none;
    color: white;
  }
  </style>
  