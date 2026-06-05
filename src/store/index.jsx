// 整个store的配置文件
import { configureStore } from "@reduxjs/toolkit";
import storage from 'redux-persist/lib/storage'; // defaults to localStorage for web
import { persistReducer, persistStore } from 'redux-persist'; // 引入redux-persist的persistReducer函数，用于持久化reducer
import { combineReducers } from 'redux';

import { userSlice } from "./userSlice";

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['userSlice'], // 只有这里的 reducer 会被持久化
  // blacklist: ['someOtherReducer'], // 不持久化的 reducer
};
const rootReducer = combineReducers({ // 合并多个reducer，用于创建store
  userSlice: userSlice.reducer, // 引入userSlice的reducer，用于管理用户信息
  // 其他reducer...
});
const persistedReducer = persistReducer(persistConfig, rootReducer);
const store = configureStore({
  reducer: persistedReducer
})
export const persistor = persistStore(store); // 导出persistor，用于持久化存储
export default store; // 导出store，供应用使用