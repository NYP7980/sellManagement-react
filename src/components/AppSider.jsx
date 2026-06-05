import { useState, React, useEffect } from 'react'
import './AppSider.css'
import { Button, Menu } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';

export default function AppSider(props) {
    // const [collapsed] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    // 根据当前路径自动展开父菜单
    const findDefaultOpenKeys = () => {
        const currentPath = location.pathname;
        const parentKey = props.items.find(item =>
            item.children?.some(child => child.path === currentPath)
        )?.key;
        return parentKey ? [parentKey] : [];
    };


    // 初始化展开状态（优先从本地存储读取）
    const [openKeys, setOpenKeys] = useState(() => {
        const saved = localStorage.getItem('siderOpenKeys');
        return saved ? JSON.parse(saved) : findDefaultOpenKeys();
    });



    // 本地存储同步逻辑
    useEffect(() => {
        localStorage.setItem('siderOpenKeys', JSON.stringify(openKeys));
    }, [openKeys]);

    useEffect(() => {
        const currentPath = location.pathname;

        // 自动展开父级菜单
        const parentKey = props.items.find(item =>
            item.children?.some(child => child.path === currentPath)
        )?.key;

        setOpenKeys(prev =>
            parentKey ? [...new Set([...prev, parentKey])] : prev
        );
    }, [location.pathname]);

    const handleOpenChange = (keys) => {
        const latestOpenKey = keys.find(key => !openKeys.includes(key));
        setOpenKeys(latestOpenKey ? [latestOpenKey] : []);
    };

    const handleClick = (e) => {
        const path = e.item.props.path;
        path && navigate(path);
    };


    return (
        <div>
            <Menu
                selectedKeys={[location.pathname]}
                openKeys={openKeys}
                onOpenChange={handleOpenChange}
                mode="inline"
                theme="light"
                onClick={handleClick}
                items={props.items.map(item => ({
                    ...item,
                    label: item.label,
                    children: item.children?.map(child => ({
                        ...child,
                        label: <span onClick={() => navigate(child.path)}>{child.label}</span>
                    }))
                }))}
            />
        </div>
    )
}