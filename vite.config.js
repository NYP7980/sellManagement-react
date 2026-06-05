import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src'
    }
  },
  server: {
    proxy: {
      "/api":{
        target:'http://8.137.157.16:9002',  //访问真实接口的服务器前缀
        changeOrigin: true,  //是否跨域
        ws: true, 
        rewrite: (path) => path.replace(/^\/api/, '') //访问真实接口取消的服务器前缀 
      },
      // 仅作为示例 - 实际情况可能需要更复杂的配置 并且会被/api拦截
      // "/api/upload":{
      //   target:'http://8.137.157.16:9002',  //访问真实接口的服务器前缀
      //   changeOrigin: true,  //是否跨域
      //   ws: true,  //websocket(实时响应数据)接口 是否跨域
      //   rewrite: (path) => path.replace(/^\/api\/upload/, '/upload') //访问真实接口取消的服务器前缀
      // }
    }
  }
})
