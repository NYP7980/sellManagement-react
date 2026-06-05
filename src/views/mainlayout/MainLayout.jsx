import React from 'react'
import { Outlet } from 'react-router-dom'
import './MainLayout.css'
import '@/assets/css/reset.css'
import '@/assets/css/public.css'

import logo from '@/assets/imgs/logo.png'
import AppSider from '@/components/AppSider'
import AppHeader from '@/components/AppHeader'
import { LaptopOutlined, NotificationOutlined, UserOutlined } from '@ant-design/icons';
import { Flex, Breadcrumb, Layout } from 'antd';
import {
    AppstoreOutlined,
    ContainerOutlined,
    DesktopOutlined,
    MailOutlined,
    PieChartOutlined,
} from '@ant-design/icons';
const { Header, Content, Sider } = Layout;
const headerStyle = {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    textAlign: 'center',
    color: '#fff',
    height: '64px',
    paddingInline: 48,
    lineHeight: '64px',
    backgroundColor: '#4096ff',
};
const contentStyle = {
    textAlign: 'center',
    margin:"10px",
    minHeight: '100%',
    lineHeight: '120px',
    backgroundColor: '#fff',
    
};
const siderStyle = {
    textAlign: 'center',
    lineHeight: '120px',
    color: '#fff',
    backgroundColor: '#1677ff',
};
const layoutStyle = {
    borderRadius: 8,
    overflow: 'hidden',
    width: '100%',
    height: '100%',
    minHeight: '940px'
};
const items = [
    { key: '1',path:'/home', icon: <PieChartOutlined />, label: '首页' }
    ,{
        key: 'sub1',
        label: '账号管理',
        icon: <MailOutlined />,
        children: [
            { key: '2', label: '账号列表' , path: '/accountlist'},
            { key: '3', label: '添加账号' , path: '/accountadd'},
            { key: '4', label: '个人中心' , path: '/accountcenter'},
            { key: '5', label: '修改密码' , path: '/editpwd'},
        ],
    },{
        key: 'sub2',
        label: '商品管理',
        icon: <AppstoreOutlined />,
        children: [
            { key: '6', label: '商品列表' , path: '/goodslist'},
            { key: '7', label: '添加商品' , path: '/goodsadd'},
            { key: '8', label: '商品分类' , path: '/goodstype'},
            
        ],
    },
    { key: '9', icon: <DesktopOutlined />, label: '订单管理' , path: '/ordermanage'},
    { key: '10', icon: <ContainerOutlined />, label: '店铺管理' , path: '/shopmanage'},
    {
        key: 'sub3',
        label: '统计数据',
        icon: <MailOutlined />,
        children: [
            { key: '11', label: '商品统计' , path: '/goodstatistics'},
            { key: '12', label: '订单统计' , path: '/orderstatistics'},
        ],
    },{
        key: 'sub4',
        label: '权限管理',
        icon: <AppstoreOutlined />,
        children: [
            { key: '13', label: '权限管理' , path: '/rightsmanage'},
            { key: '14', label: '角色管理' , path: '/rolemanage'},
        ],
    },
];
export default function MainLayout() {
    return (
        <>
            <div className="main">
                <Flex gap="middle" wrap>
                    <Layout style={layoutStyle}>
                        <Sider width="15%" style={siderStyle}>
                            <div className="siderHeader">
                                <img className='logoImg' src={logo} alt="headerImg" />
                                <h2>五味经纬</h2>
                            </div>
                            <AppSider items={items}>
                            </AppSider>
                        </Sider>
                        <Layout>
                            <Header style={headerStyle}>
                            <AppHeader items={items}/>

                            </Header>
                            <Content style={contentStyle}>
                                <Outlet/>
                            </Content>
                        </Layout>
                    </Layout>
                </Flex>
            </div>
        </>
    )
}
