import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import vant from 'vant'
// 2. 引入 Vant 的样式文件
import 'vant/lib/index.css'
import { createPinia } from 'pinia'

const app = createApp(App)
app.use(vant)
app.use(router)
app.use(createPinia())
app.mount('#app')
