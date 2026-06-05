import React from 'react';
import { useNavigate } from'react-router-dom';
import { DownOutlined } from '@ant-design/icons';
import { Dropdown, message, Space } from 'antd';
import { useSelector } from 'react-redux';
const items = [
  {
    label: '个人中心',
    key: '1',
  },
  {
    label: '退出登录',
    key: '2',
  },
];
const App = () => {
    const navigate = useNavigate(); // 将钩子移到组件内部
    const {userInfo} = useSelector(state=>state.userSlice)
    const onClick = ({ key }) => {
      if (key === '1') {
        navigate('/accountcenter');
      } else {
        message.info('退出登录成功');
        navigate('/'); 
      }
    };
  
    return (
      <Dropdown menu={{ items, onClick }}>
        <a onClick={e => e.preventDefault()}>
          <Space>
            欢迎登陆,{userInfo.account}
            <DownOutlined />
          </Space>
        </a>
      </Dropdown>
    );
  };

export default App;