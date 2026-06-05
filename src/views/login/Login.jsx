import React from 'react';
import { useNavigate } from "react-router";
import { Button, message, Form, Input } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { loginApi, getUserInfoApi } from '@/api/account';
import './login.css';
import { changeToken, changeId, changeUserInfo } from '@/store/userSlice';
import { useDispatch, useSelector } from 'react-redux';
import store from '@/store' 
const onFinishFailed = errorInfo => {
    message.error(errorInfo || '请检查表单输入！');
};

export default function Login() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const handleGetUserInfo = async (id) => {
        try {
            const res = await getUserInfoApi(id);
            const processedInfo = {
                ...res.accountInfo,
                token: store.getState().userSlice.userInfo.token // 从store直接获取最新token
            };
            dispatch(changeUserInfo(processedInfo));
        } catch (error) {
            console.error('获取用户信息失败:', error);
            throw error;
        }
    };
    const onFinish = async (values) => {
        try {
            const data = { account: values.username, password: values.password };
            const loginRes = await loginApi(data);

            if (loginRes.code !== 0) {
                message.error(loginRes.msg || '登录失败');
                return;
            }
            // 同步更新token和id
            dispatch(changeToken(loginRes.token));
            dispatch(changeId(loginRes.id));

            // 直接使用登录返回的id获取用户信息
            await handleGetUserInfo(loginRes.id);

            // 自动跳转（不需要再判断token）
            message.success('登录成功！');
            navigate("/home");

        } catch (err) {
            message.error('登录失败');
            console.log(err);

        }
    };

    return (
        <div className="main">
            <div className="loginMain">
                <Form
                    className='loginForm'
                    name="basic"
                    initialValues={{ remember: false }}
                    onFinish={onFinish}
                    onFinishFailed={onFinishFailed}
                >
                    <h1>系统登陆</h1>
                    <Form.Item
                        name="username"
                        rules={[{ required: true, message: '请输入账号!' }]}
                    >
                        <Input
                            className='loginInput'
                            placeholder="请输入账号"
                            prefix={<UserOutlined />}
                        />
                    </Form.Item>
                    <Form.Item
                        name="password"
                        rules={[{ required: true, message: '请输入密码!' }]}
                    >
                        <Input.Password
                            prefix={<LockOutlined />}
                            className='loginInput'
                            placeholder='请输入密码'
                        />
                    </Form.Item>
                    <Form.Item>
                        <Button
                            className='loginBtn'
                            type="primary"
                            htmlType="submit"
                            block
                        >
                            登录
                        </Button>
                    </Form.Item>
                </Form>
            </div>
        </div>
    );
}