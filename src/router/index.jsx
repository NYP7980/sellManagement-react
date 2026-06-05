import { createBrowserRouter } from "react-router";

import Home from "@/views/home/Home";
import Login from "@/views/login/Login";
import MainLayout from "@/views/mainlayout/MainLayout";

import AccountAdd from "@/views/account/children/AccountAdd";
import EditPwd from "@/views/account/children/EditPwd";
import AccountList from "@/views/account/children/AccountList";
import Center from "@/views/account/children/Center";

import GoodsAdd from "@/views/goods/children/GoodsAdd";
import GoodsList from "@/views/goods/children/GoodsList";
import GoodsType from "@/views/goods/children/GoodsType";

import OrderMana from "@/views/order/OrderMana";
import ShopMana from "@/views/shop/ShopMana";

import RightsMana from "@/views/rights/children/RightsMana";
import RoleMana from "@/views/rights/children/RoleMana";

import GoodStatistics from "@/views/statistics/children/GoodStatistics";
import OrderStatistics from "@/views/statistics/children/OrderStatistics";
import Error from "@/views/error/Error";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },{
    element: <MainLayout />,
    children: [
      {
        path: "home",
        element: <Home />,
        label: '首页'
      },
      {
        label: '账号',
        children:[
          {
            path: "accountadd",
            element: <AccountAdd />,
            label: '添加账号'
          },{
            path: "accountlist",
            element: <AccountList />,
            label: '账号列表'
          },{
            path: "accountcenter",
            element: <Center />,
            label: '个人中心'
          },{
            path: "editpwd",
            element: <EditPwd />,
            label: '修改密码'
          },    
        ]
      },{
        label: '商品',
        children:[
          {
            path: "goodsadd",
            element: <GoodsAdd />,
            label: '添加商品'
          },{
            path: "goodslist",
            element: <GoodsList />,
            label: '商品列表'
          },{
            path: "goodstype",
            element: <GoodsType />,
            label: '商品分类'
          },
        ]
      },{
        path: "ordermanage",
        element: <OrderMana />,
        label: '订单管理'
      },{
        path: "shopmanage",
        element: <ShopMana />,
        label: '店铺管理'
      },{
        path: "rightsmanage",
        element: <RightsMana />,
        label: '权限管理'
      },{
        path: "rolemanage",
        element: <RoleMana />,
        label: '角色管理'
      },{
        path: "goodstatistics",
        element: <GoodStatistics />,
        label: '商品统计'
      },{
        path: "orderstatistics",
        element: <OrderStatistics />,
        label: '订单统计'
      }
    ]
  },{
    path:'*',
    element:<Error />
  }
]);

export default router;