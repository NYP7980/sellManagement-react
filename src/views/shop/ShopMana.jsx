import React, { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import {
  Form,
  Input,
  Button,
  Upload,
  Checkbox,
  InputNumber,
  TimePicker,
  Modal,
  message
} from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { shopInfoApi, shopEditApi, uploadApi } from '@/api/shop';
import { baseURL } from '@/assets/commen';

const { TextArea } = Input;
const { RangePicker } = TimePicker;

const defaultSupports = [
  '单人精彩套餐',
  'VC无限橙果汁全场8折',
  '在线支付满28减5',
  '特价饮品八折抢购',
  '中秋特惠',
  '国庆特价',
  '春节1折折扣'
];

const ShopManagement = () => {
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState([]);
  const [avatar, setAvatar] = useState('');
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewImage, setPreviewImage] = useState('');
  const [loading, setLoading] = useState(false);

  // 图片上传处理
  const handleUpload = async ({ file, onSuccess }) => {
    try {
      const formData = new FormData();
      formData.append('avatar', file); // 必须与后端字段名一致

      // 添加其他必要参数
      formData.append('shopId', form.getFieldValue('id'));

      // 显示上传进度
      const config = {
        onUploadProgress: progressEvent => {
          const percent = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          file.status = 'uploading';
          file.percent = percent;
        }
      };

      const res = await uploadApi(formData, config);
      console.log(res);

      if (res.data.code === 0) {
        onSuccess(res.data.imgUrl);
        message.success('上传成功');
      }
    } catch (error) {
      message.error('上传失败');
      console.error('上传错误:', error);
    }
  };

  // 图片预览处理
  const handlePreview = async file => {
    if (!file.url && !file.preview) {
      file.preview = await new Promise(resolve => {
        const reader = new FileReader();
        reader.readAsDataURL(file.originFileObj);
        reader.onload = () => resolve(reader.result);
      });
    }
    setPreviewImage(file.url || file.preview);
    setPreviewVisible(true);
  };

  // 加载店铺信息
  const loadShopInfo = async () => {
    const { data } = await shopInfoApi();
    if (data) {
      // 转换时间格式
      const dateRange = data.date.map(d => dayjs(d)) || [];
      // 初始化表单值
      form.setFieldsValue({
        ...data,
        date: dateRange,
        supports: data.supports || []
      });

      // 设置图片
      setAvatar(data.avatar);
      setFileList(
        (data.pics || []).map((pic, index) => ({
          uid: `pic-${index}-${Date.now()}`,
          name: pic.split('/').pop(),
          status: 'done',
          url: baseURL + pic
        }))
      );
    }else{
      message.error('获取店铺信息失败');
    }

  };

  // 表单提交
  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();

      // 转换日期格式为ISO字符串数组
      const processedDates = values.date?.map(d => d.toISOString()) || [];

      const payload = {
        ...values,
        id: 1,
        avatar: avatar.includes('/') ? avatar.split('/').pop() : avatar,
        // 处理图片列表
        pics: JSON.stringify(
          fileList.map(file => {
            // 新上传的图片
            if (file.response) return file.response.split('/').pop();

            return file.url ? file.url.replace(baseURL, '').split('/').pop() : '';
          }).filter(Boolean) // 过滤空值
        ),
        // 序列化时间范围
        date: JSON.stringify(processedDates),
        // 序列化活动支持
        supports: JSON.stringify(values.supports || []),
        // 转换数值类型
        deliveryPrice: Number(values.deliveryPrice) || 0,
        deliveryTime: Number(values.deliveryTime) || 0,
        score: Number(values.score) || 0,
        sellCount: Number(values.sellCount) || 0,
        minPrice: Number(values.minPrice) || 0
      };

      // 调试输出
      console.log('最终提交数据:', {
        ...payload,
        pics: JSON.parse(payload.pics),
        date: JSON.parse(payload.date),
        supports: JSON.parse(payload.supports)
      });

      const res = await shopEditApi(payload);
      if (res.code === 0) {
        message.success('修改成功');
        await loadShopInfo();
      }
    } catch (error) {
      message.error(error.message || '提交失败');
      console.error('提交错误详情:', {
        error,
        formValues: form.getFieldsValue(),
        fileList,
        avatar
      });
    }
  };

  useEffect(() => {
    loadShopInfo();
  }, []);

  return (
    <div className="shop-management">
      <div className="header">
        <p className="title">店铺管理</p>
        <Button
          type="primary"
          onClick={handleSubmit}
          loading={loading}
        >
          保存修改
        </Button>
      </div>

      <Form
        form={form}
        labelCol={{ span: 4 }}
        wrapperCol={{ span: 18 }}
        initialValues={{
          deliveryPrice: 20,
          deliveryTime: 10,
          score: 5,
          sellCount: 10,
          minPrice: 20
        }}
      >
        {/* 基础信息 */}
        <Form.Item
          label="店铺名称"
          name="name"
          rules={[{ required: true }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="店铺公告"
          name="bulletin"
          rules={[{ required: true }]}
        >
          <TextArea rows={3} />
        </Form.Item>

        {/* 图片上传 */}
        <Form.Item label="店铺头像" name="avatar">
          <Upload
            listType="picture-card"
            showUploadList={false}
            customRequest={handleUpload}
            onChange={({ file }) => {
              if (file.status === 'done') {
                setAvatar(file.response);
              }
            }}
          >
            {avatar ? (
              <img
                src={`${baseURL}${avatar}`}
                alt="avatar"
                style={{
                  width: '100%',
                  borderRadius: 4,
                  objectFit: 'cover'
                }}
              />
            ) : (
              <div>
                <PlusOutlined />
                <div style={{ marginTop: 8 }}>上传头像</div>
              </div>
            )}
          </Upload>
        </Form.Item>

        <Form.Item
          label="店铺图片"
          name="pics"
          rules={[{ required: true }]}
        >
          <Upload
            listType="picture-card"
            fileList={fileList}
            customRequest={handleUpload}
            onPreview={handlePreview}
            onChange={({ fileList }) => setFileList(fileList)}
            beforeUpload={() => false}
          >
            {fileList.length >= 5 ? null : (
              <div>
                <PlusOutlined />
                <div style={{ marginTop: 8 }}>上传图片</div>
              </div>
            )}
          </Upload>
        </Form.Item>

        {/* 运营设置 */}
        <Form.Item
          label="营业时间"
          name="date"
          rules={[{ required: true }]}
        >
          <RangePicker
            format="HH:mm"
            showTime={{ format: 'HH:mm' }}
            style={{ width: '100%' }}
          />
        </Form.Item>

        <Form.Item
          label="起送价"
          name="deliveryPrice"
          rules={[{ required: true }]}
        >
          <InputNumber
            min={0}
            formatter={value => `¥ ${value}`}
            style={{ width: '100%' }}
          />
        </Form.Item>

        <Form.Item
          label="配送时间"
          name="deliveryTime"
          rules={[{ required: true }]}
        >
          <InputNumber
            min={0}
            addonAfter="分钟"
            style={{ width: '100%' }}
          />
        </Form.Item>

        {/* 其他信息 */}
        <Form.Item
          label="好评率"
          name="score"
          rules={[{ required: true }]}
        >
          <InputNumber
            min={0}
            max={100}
            formatter={value => `${value}%`}
            style={{ width: '100%' }}
          />
        </Form.Item>

        <Form.Item
          label="月销量"
          name="sellCount"
          rules={[{ required: true }]}
        >
          <InputNumber
            min={0}
            style={{ width: '100%' }}
          />
        </Form.Item>

        <Form.Item
          label="配送描述"
          name="description"
          rules={[{ required: true }]}
        >
          <TextArea rows={2} />
        </Form.Item>

        <Form.Item
          label="优惠活动"
          name="supports"
          rules={[{ required: true }]}
        >
          <Checkbox.Group>
            {defaultSupports.map((item, index) => (
              <Checkbox
                key={index}
                value={item}
                style={{
                  display: 'block',
                  marginBottom: 8
                }}
              >
                {item}
              </Checkbox>
            ))}
          </Checkbox.Group>
        </Form.Item>
      </Form>

      {/* 图片预览 */}
      <Modal
        open={previewVisible}
        footer={null}
        onCancel={() => setPreviewVisible(false)}
      >
        <img
          alt="预览"
          style={{
            width: '100%',
            maxHeight: '70vh',
            objectFit: 'contain'
          }}
          src={previewImage}
        />
      </Modal>
    </div>
  );
};

export default ShopManagement;