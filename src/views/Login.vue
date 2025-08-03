<template>
    <div class="login-container">
      <!-- 图片加一个包裹容器方便居中 -->
      <div class="logo">
        <van-image width="100" height="100" lazy-load src="vue.svg" />
      </div>
  
      <van-form @submit="onSubmit">
        <van-cell-group inset>
          <van-field
            v-model="phone"
            name="phone"
            label="手机号"
            placeholder="请输入手机号"
            type="tel"
            :rules="[{ required: true, message: '请填写手机号' }]"
          />
          <van-field
            v-model="password"
            name="password"
            label="密码"
            placeholder="请输入密码"
            type="password"
            :rules="[{ required: true, message: '请填写密码' }]"
          />
        </van-cell-group>
  
        <div style="margin: 16px;">
          <van-button round block type="primary" native-type="submit">
            登录
          </van-button>
        </div>
      </van-form>
    </div>
  </template>
  

<script setup>
import { ref } from 'vue'
import { Toast } from 'vant'

const phone = ref('')
const password = ref('')

const onSubmit = async () => {
    if (!phone.value || !password.value) {
        Toast.fail('请填写完整信息')
        return
    }

    //Simulate login
}
</script>

<style scoped>
.login-container {
  padding: 40px 20px;
}

.logo {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}
</style>