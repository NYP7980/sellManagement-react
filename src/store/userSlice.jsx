import { createSlice } from '@reduxjs/toolkit'
// 暴露向整个应用提供的方法

export const userSlice = createSlice({
  name: 'user', // 切片名称，用于区分不同的切片
  initialState: { 
    userInfo: { 
      account: '', 
      imgUrl: '', 
      token: '',
      id: '',
    }
  },reducers: { // 定义修改state的方法
    changeUserInfo(state, { payload }) { // 修改用户信息整体
      state.userInfo ={...payload} ;
      
    },
    changeToken(state, { payload }) { // 修改token
      state.userInfo.token = payload;
    },changeImgUrl(state, { payload }) { // 修改用户头像
      state.userInfo.imgUrl = payload;
    },changeId(state, { payload }){  
      state.userInfo.id = payload;
    }
}
})

export const {changeUserInfo,changeId ,changeToken,changeImgUrl } = userSlice.actions // 导出修改state的方法，供组件调用