import request from '@/utils/axios'
// 获取商品列表接口
const getGoodsListApi = (currentPage, pageSize) => request.get('/goods/list', { params: { currentPage, pageSize } })
// 删除商品接口
const delGoodsApi = id => request.get('/goods/del', { params: { id } })
// 修改商品接口
const editGoodsApi = data => request.post('/goods/edit', data)
// 商品图片上传接口
const uploadGoodsImgApi = data => request.post(`/goods/goods_img_upload`, data)
// 获取商品分类名称
const getGoodsCategoryApi = () => request.get('/goods/categories')
// 添加商品接口
const addGoodsApi = data => request.post('/goods/add', data)
// 获取商品分类信息
const getCateInfoApi = (currentPage, pageSize) => request.get('/goods/catelist', { params: { currentPage, pageSize } })
// 删除商品分类信息
const delCateInfoApi = id => request.get('/goods/delcate', { params: { id } })
// 添加商品分类信息
const addCateInfoApi = data => request.post('/goods/addcate', data)
// 修改商品分类信息
const editCateInfoApi = data => request.post('/goods/editcate', data)
export {editCateInfoApi,delCateInfoApi,addCateInfoApi,addGoodsApi,getGoodsCategoryApi,uploadGoodsImgApi,getGoodsListApi,delGoodsApi,editGoodsApi,getCateInfoApi} 