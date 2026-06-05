import axios from 'axios'
import {message} from 'antd'
import store from '@/store' 
const request = axios.create({
    baseURL:'/api',
    timeout:10000,
})
request.interceptors.request.use(
  async (config) => {
    try {
      // 确保每次获取最新状态
      const state = store.getState()
      const token = state.userSlice?.userInfo?.token
      // console.log(state.userSlice?.userInfo);
      
      
      // 动态添加token逻辑
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      } else {
        console.warn('No token available')
      }
      return config
    } catch (error) {
      message.error('Token配置失败')
      return Promise.reject(error)
    }
  },
  error => Promise.reject(error)
)
  
  // 响应拦截器
  request.interceptors.response.use(
    response => {
      const res = response.data
      if (response.status !== 200) {
        message.error(res.msg || 'Error')

        return Promise.reject(new Error(res.msg || 'Error'))
      }
      return res
    },
    error => {
     message.error(error.message)
      return Promise.reject(error)
    }
  )
export default request;