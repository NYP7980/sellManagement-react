import React, { useState } from 'react'
import { Button, message, Checkbox, Form, Radio, Input } from 'antd';

import { addUserApi } from '@/api/account'
export default function AccountAdd() {
  const [value, setValue] = useState(1);
  const onChange = e => {
    setValue(e.target.value);
  };

  const onFinish = async values => {
    const formData = {
      account: values.username,
      password: values.password,
      userGroup: value,
    }
    console.log(formData);
    const res = await addUserApi(formData)
    if (res.code === 0) {
      message.success('添加成功')
    } else {
      message.error(res.msg || '添加失败')
    }
  };
  const onFinishFailed = errorInfo => {
    console.log('Failed:', errorInfo);
  };
  return (
    <>
      <p className='title'>添加账号</p>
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
          label="账号"
          name="username"
          rules={[{ required: true, message: '请输入你的账号!' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="密码"
          name="password"
          rules={[{ required: true, message: '请输入你的密码!' }]}
        >
          <Input.Password />
        </Form.Item>

        <Form.Item
          rules={[{ required: true, message: '选择你的用户组!' }]}>
          <Radio.Group
            value={value}
            onChange={onChange}
            options={[
              { value: '普通管理员', label: '普通帕鲁' },
              { value: '超级管理员', label: '四金色词条帕鲁' },
            ]}
          />
        </Form.Item>

        <Form.Item label={null}>
          <Button type="primary" htmlType="submit" >
            Submit
          </Button>
        </Form.Item>
      </Form>
    </>
  )
}
