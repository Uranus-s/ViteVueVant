import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import vant from 'vant'
import { Lazyload } from 'vant'
import 'vant/lib/index.css';
import "vant/es/toast/style"

import '@/styles/index.less';
import '@/styles/theme.less';

import 'lib-flexible/flexible'

const app = createApp(App)
app.use(router)
app.use(vant)
app.use(Lazyload)
app.mount('#app')