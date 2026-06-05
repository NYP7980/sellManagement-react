import React from 'react'
import './AppHeader.css'
import '@/assets/css/reset.css'
import AppBreadcumb from './AppBreadcumb'
import AppAvatar from './AppAvatar'
export default function AppHeader({items}) {
  return (
    <>
    <div className="headerMain">
        <div className="headerLeft">
            <AppBreadcumb items = {items}/>
        </div>
        <div className="headerRight">
            <AppAvatar/>
        </div>
    </div>
    </>
  )
}
