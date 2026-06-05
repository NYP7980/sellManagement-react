import request from '@/utils/axios'
// 获取店铺详情
const shopInfoApi = () => request.get(`/shop/info`)
// 修改店铺信息
const shopEditApi = data => request.post(`/shop/edit`, data)
// 上传店铺图片
const uploadApi = () => request.post(`/shop/upload`)
export {shopInfoApi, shopEditApi, uploadApi} 