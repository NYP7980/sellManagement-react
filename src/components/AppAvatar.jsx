import React from 'react'
import './AppAvatar.css'
import {useSelector} from 'react-redux'
import AppDropdown from './AppDropdown'
import {baseURL} from'@/assets/commen'
export default function AppAvatar() {
  const {userInfo} = useSelector(state=>state.userSlice)
  console.log(userInfo);
  
  return (
    <>
    <div className="avatarMain">
        <AppDropdown/>
        <img src={baseURL+userInfo.imgUrl} alt="avatarImg" className='avatarImg' />
    </div>
    </>
  )
}
