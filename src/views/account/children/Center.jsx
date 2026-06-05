import React,{useState,useEffect} from 'react'
import { Descriptions,message } from 'antd';
import dayjs from 'dayjs';
import { baseURL } from '@/assets/commen';
import AppAvatarUpload from '@/components/AppAvatarUpload';
import store from '@/store' 
import { useSelector,useDispatch } from 'react-redux';
import {changeUserInfo} from '@/store/userSlice'
export default function Center() {
  const {userInfo} = useSelector(state=>state.userSlice)
  useEffect(() => { 
  }, []);
  const items = [
    { label: 'userId', children: userInfo.id },
    { label: 'cTime', children: dayjs(userInfo.ctime).format('YYYY/MM/DD') },
    { label: 'userGroup', children: userInfo.userGroup },
    { label: 'account', children: userInfo.account },
    {
      label: 'avatar',
      span: { xs: 1, sm: 2, md: 3, lg: 3, xl: 2, xxl: 2 },
      children: <AppAvatarUpload/>
    },
  ];

  return (
    <>
      <p className='title'>个人中心</p>
      <div className="main">
        <Descriptions
          bordered
          column={{ xs: 1, sm: 2, md: 3, lg: 3, xl: 4, xxl: 4 }}
          items={items}
        />
      </div>
    </>
  )
}