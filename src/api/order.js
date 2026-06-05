import request from '@/utils/axios'
import dayjs from 'dayjs'
const ORDER_API = '/order'

const getOrderListApi = params => 
  request.get(`${ORDER_API}/list`, { 
    params: {
      ...params,
      date: params.date?.map(d => dayjs(d).format('YYYY-MM-DD HH:mm:ss'))
    } 
  })

const getOrderDetailApi = id => 
  request.get(`${ORDER_API}/detail`, { params: { id } })

const editOrderApi = data => 
  request.post(`${ORDER_API}/edit`, data, {
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    }
  })

export {getOrderDetailApi,getOrderListApi,editOrderApi}