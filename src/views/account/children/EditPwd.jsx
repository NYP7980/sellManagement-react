import React from 'react'
import { Button, message, Form, Input } from 'antd';
import { useNavigate } from "react-router";
import {editPwdApi} from '@/api/account'

const onFinishFailed = errorInfo => {
  console.log('Failed:', errorInfo);
};
export default function EditPwd() {
  const navigate = useNavigate();
const onFinish = async values => {
  console.log('Success:', values);
  if (values.password !== values.oldPassword) {
    if (values.password === values.checkPassword) {
      const res = await editPwdApi({
        id:localStorage.getItem('id'),
        oldPwd:values.oldPassword,
        newPwd:values.password
      });
      if (res.code === 0) {
       message.success(res.msg||'修改成功!,请重新登陆!'); 
       localStorage.removeItem('token');
       localStorage.removeItem('id');
       navigate("/");
      }else{
        message.error(res.msg||'修改失败!');
      }
      
   }else{
    message.error('新密码与确认密码不一致!');
   }
  }else{
    message.error('新密码不能与原密码相同!');
    return;
  }
};
  return (
    <>
      <p className='title'>修改密码</p>
      <div className="main">
        <Form
          name="basic"
          labelCol={{ span: 8 }}
          wrapperCol={{ span: 16 }}
          style={{ maxWidth: 600 }}
          initialValues={{ remember: true }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <Form.Item
            label="请输入原密码"
            name="oldPassword"
            rules={[{ required: true, message: 'Please input your username!' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="新密码"
            name="password"
            rules={[{ required: true, message: 'Please input your username!' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="确认新密码"
            name="checkPassword"
            rules={[{ required: true, message: 'Please input your password!' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item label={null}>
            <Button type="primary" htmlType="submit">
              Submit
            </Button>
          </Form.Item>
        </Form>
      </div>
    </>
  )
}
