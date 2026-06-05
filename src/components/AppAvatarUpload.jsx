import React, { useState } from 'react';
import { LoadingOutlined, PlusOutlined } from '@ant-design/icons';
import { Flex, message, Upload } from 'antd';
import { baseURL } from '@/assets/commen';
import { uploadAvatarApi } from '@/api/account';
import { useSelector, useDispatch } from 'react-redux';
import { changeImgUrl } from '@/store/userSlice';

const beforeUpload = (file) => {
  const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
  if (!isJpgOrPng) {
    message.error('头像仅支持上传JPG/PNG格式的图片！');
  }
  const isLt2M = file.size / 1024 / 1024 < 2;
  if (!isLt2M) {
    message.error('头像大小不能超过2MB！');
  }
  return isJpgOrPng && isLt2M;
};

const AppAvatarUpload = () => {
  const { userInfo } = useSelector((state) => state.userSlice);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const handleUpload = async ({ file, onSuccess, onError }) => {
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('id', userInfo.id);

    try {
      const res = await uploadAvatarApi(formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      if (res.code === 0) {
        // 根据实际API响应结构调整访问路径
        const imgUrl = res.data?.imgUrl || res.imgUrl;
        const fullUrl =  imgUrl;
        dispatch(changeImgUrl(fullUrl));
        onSuccess(fullUrl, file);
        message.success('头像上传成功！');
      } else {
        onError(new Error(res.msg || '上传失败'));
        message.error(res.msg || '头像上传失败，请重试！');
      }
    } catch (error) {
      onError(error);
      message.error('服务器连接失败，请稍后重试！');
      console.error('上传错误:', error);
    } finally {
      setLoading(false);
    }
  };

  const uploadButton = (
    <div>
      {loading ? <LoadingOutlined /> : <PlusOutlined />}
      <div style={{ marginTop: 8 }}>{loading ? '上传中...' : '更换头像'}</div>
    </div>
  );

  return (
    <Flex gap="middle" wrap>
      <Upload
        name="avatar"
        listType="picture-card"
        className="avatar-uploader"
        showUploadList={false}
        customRequest={handleUpload}
        beforeUpload={beforeUpload}
      >
        {userInfo.imgUrl ? (
          <img
            src={baseURL+userInfo.imgUrl}
            alt="avatar"
            style={{ width: '100%', borderRadius: '50%' }}
          />
        ) : (
          uploadButton
        )}
      </Upload>
    </Flex>
  );
};

export default AppAvatarUpload;