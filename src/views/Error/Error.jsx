import React, { Component } from 'react'
import './Error.css'
import errImg from '@/assets/imgs/error.gif'
export default class Error extends Component {
  render() {
    const goBack = () => {
        window.history.go(-1)
    } 
    return (
        <>
        <div className='errorMain'>
            <img src={errImg} alt="" onClick={goBack}/>
        </div>
        <p>点击GIF返回上一界面</p>
        </>
    )
  }
}
