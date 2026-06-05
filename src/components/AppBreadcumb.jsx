import { useLocation } from "react-router-dom";
import { Breadcrumb } from "antd";

export default function AppBreadcrumb() {
  const location = useLocation();
  const breadcrumbMap = {
    '/home': ['首页'],
    '/accountadd': ['首页', '账号', '添加账号'],
    '/accountlist': ['首页', '账号', '账号列表'],
    '/accountcenter': ['首页', '账号', '个人中心'],
    '/editpwd': ['首页', '账号', '修改密码'],
    '/goodsadd': ['首页', '商品', '添加商品'],
    '/goodslist': ['首页', '商品', '商品列表'],
    '/goodstype': ['首页', '商品', '商品分类'],
    '/ordermanage': ['首页', '订单管理'],
    '/shopmanage': ['首页', '店铺管理'],
    '/rightsmanage': ['首页', '权限管理'],
    '/rolemanage': ['首页', '角色管理'],
    '/goodstatistics': ['首页', '商品统计'],
    '/orderstatistics': ['首页', '订单统计']
  };
  const items = breadcrumbMap[location.pathname]?.map((label, index, arr) => ({
    title: label,
    href: index === arr.length - 1 ? undefined : '#'
  })) || [];

  return <Breadcrumb items={items} />;
}