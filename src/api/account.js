import request from '@/utils/axios'
// 登录接口
const loginApi =data=> request.post('/users/checkLogin',data);
// 用户列表接口
const userListApi =(currentPage,pageSize)=> request.get('/users/list',{params:{currentPage,pageSize}});
// 编辑用户接口
const editUserApi =data=> request.post('/users/edit',data);
// 删除用户接口
const delUserApi =id=> request.get('/users/del',{params:{id}});
// 添加用户接口
const addUserApi =data=> request.post('/users/add',data);
// 获取用户详情接口
const getUserInfoApi =id=> request.get('/users/accountinfo',{params:{id}});
// 上传用户头像接口
const uploadAvatarApi =data=> request.post(`/users/avatar_upload?id=${localStorage.getItem('id')}`,data);
// 修改密码接口
const editPwdApi =data=> request.post('/users/editpwd',data);
export {editPwdApi,uploadAvatarApi,getUserInfoApi,addUserApi,loginApi,userListApi,editUserApi,delUserApi};