import React, { useState, useEffect } from 'react'
import { Form, Input, InputNumber, Button, message, Modal, Upload, Select, Spin } from 'antd'
import { LoadingOutlined, PlusOutlined } from '@ant-design/icons'
import { addGoodsApi, getGoodsCategoryApi, uploadGoodsImgApi } from '@/api/goods'
import { baseURL } from '@/assets/commen'

const { Option } = Select

export default function GoodsAdd() {
  const [form] = Form.useForm()
  const [categories, setCategories] = useState([])
  const [categoryLoading, setCategoryLoading] = useState(false)
  const [imageUrl, setImageUrl] = useState()
  const [uploadLoading, setUploadLoading] = useState(false)

  // 获取商品分类
  const getCategories = async () => {
    try {
      setCategoryLoading(true)
      const res = await getGoodsCategoryApi()
      setCategories(res.categories || [])
    } catch (error) {
      console.log(error);
      
      message.error('获取分类失败')
    } finally {
      setCategoryLoading(false)
    }
  }

  // 图片上传处理
  const handleUpload = async ({ file }) => {
    const formData = new FormData()
    formData.append('file', file)
    
    try {
      setUploadLoading(true)

      const res = await uploadGoodsImgApi(formData)
      form.setFieldsValue({ imgUrl: res.imgUrl })
      setImageUrl(baseURL + res.imgUrl)
      message.success('上传成功')
    } catch (error) {
      console.log(error);
      message.error('上传失败')
    } finally {
      setUploadLoading(false)
    }
  }

  // 文件上传前校验
  const beforeUpload = file => {
    const isImage = file.type.startsWith('image/')
    if (!isImage) {
      message.error('只能上传图片文件!')
      return Upload.LIST_IGNORE
    }
    const isLt5M = file.size / 1024 / 1024 < 5
    if (!isLt5M) {
      message.error('图片大小不能超过5MB!')
      return Upload.LIST_IGNORE
    }
    return true
  }

  // 提交表单
  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      const payload = {
        ...values,
        price: Number(values.price),
        imgUrl: values.imgUrl? values.imgUrl.split('/').pop() : ''
      }
      
      const res = await addGoodsApi(payload)
      if (res.code === 0) {
        message.success('商品添加成功')
        form.resetFields()
        setImageUrl(null)
      }
    } catch (error) {
      message.error('添加商品失败')
      console.error('添加失败:', error)
    }
  }

  useEffect(() => {
    getCategories()
  }, [])

  const uploadButton = (
    <div>
      {uploadLoading ? <LoadingOutlined /> : <PlusOutlined />}
      <div style={{ marginTop: 8 }}>上传图片</div>
    </div>
  )

  return (
    <>
      <p className='title'>商品添加</p>
      <div className="main">
        <Form
          form={form}
          layout="vertical"
          style={{ maxWidth: 600 }}
          onFinish={handleSubmit}
        >
          <Form.Item 
            label="商品名称" 
            name="name"
            rules={[{ required: true, message: '请输入商品名称' }]}
          >
            <Input placeholder="请输入商品名称" />
          </Form.Item>

          <Form.Item 
            label="商品分类"
            name="category"
            rules={[{ required: true, message: '请选择商品分类' }]}
          >
            <Select
              showSearch
              placeholder="选择分类"
              filterOption={(input, option) =>
                option.children.toLowerCase().includes(input.toLowerCase())
              }
              virtual
              listHeight={250}
              notFoundContent={categoryLoading ? <Spin size="small" /> : null}
            >
              {categories.map(cate => (
                <Option key={cate.cateName} value={cate.cateName}>
                  {cate.cateName}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            label="商品价格"
            name="price"
            rules={[
              { required: true, message: '请输入价格' },
              { type: 'number', min: 0, message: '价格不能小于0' }
            ]}
          >
            <InputNumber 
              min={0} 
              style={{ width: '100%' }} 
              placeholder="请输入价格" 
            />
          </Form.Item>

          <Form.Item
            label="商品描述"
            name="goodsDesc"
          >
            <Input.TextArea rows={3} placeholder="请输入商品描述" />
          </Form.Item>

          <Form.Item
            label="商品图片"
            name="imgUrl"
            valuePropName="file"
            getValueFromEvent={e => e?.file?.response?.imgUrl}
            rules={[{ required: true, message: '请上传商品图片' }]}
          >
            <Upload
              name="file"
              listType="picture-card"
              showUploadList={false}
              customRequest={handleUpload}
              beforeUpload={beforeUpload}
            >
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt="商品图片"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                uploadButton
              )}
            </Upload>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit">
              立即添加
            </Button>
          </Form.Item>
        </Form>
      </div>
    </>
  )
}