import React, { useEffect, useState } from 'react'
import {Select, Spin, Upload, Table, message, Button, Modal, Form, Input, InputNumber, Image, Popconfirm } from 'antd'
import { createStyles } from 'antd-style';
import { LoadingOutlined, PlusOutlined } from '@ant-design/icons'

import { getGoodsCategoryApi, uploadGoodsImgApi, getGoodsListApi, delGoodsApi, editGoodsApi } from '@/api/goods'

import { baseURL } from '@/assets/commen'

const useStyle = createStyles(({ css }) => ({
  customTable: css`
  .ant-table-container {
    .ant-table-body,
    .ant-table-content {
      scrollbar-width: thin;
      scrollbar-color: #eaeaea transparent;
    }
  }
`,
  formItem: css`
  margin-bottom: 16px !important;
`
}))
export default function GoodsLIst() {
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [total, setTotal] = useState(0)
  const [dataSource, setDataSource] = useState([])
  const [loading, setLoading] = useState(false)
  const [editVisible, setEditVisible] = useState(false)
  const [selectedGoods, setSelectedGoods] = useState(null)
  const [form] = Form.useForm()
  const { styles } = useStyle()
  const [imageUrl, setImageUrl] = useState()
  const [categories, setCategories] = useState([])
  const [categoryLoading, setCategoryLoading] = useState(false)
  const { Option } = Select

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

  const EditForm = ({ form, initialValues }) => {
    const { styles } = useStyle()
    const [loading, setLoading] = useState(false)


    const handleUpload = async ({ file }) => {
      try {
        setLoading(true)
        const formData = new FormData()
        formData.append('file', file)
        const res = await uploadGoodsImgApi(formData)
        // 仅存储服务器返回的相对路径
        const relativeUrl = res.imgUrl
        form.setFieldsValue({ imgUrl: relativeUrl })
        // 显示时拼接baseURL
        setImageUrl(baseURL + relativeUrl)
        message.success('上传成功')
      } catch (error) {
        console.log(error);

        message.error('上传失败')
      } finally {
        setLoading(false)
      }
    }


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

    useEffect(() => {
      if (initialValues) {
        // 显示时添加baseURL前缀
        const displayValues = {
          ...initialValues,
          imgUrl: initialValues.imgUrl?.startsWith(baseURL)
            ? initialValues.imgUrl
            : baseURL + initialValues.imgUrl
        }
        form.setFieldsValue(displayValues)
        setImageUrl(displayValues.imgUrl)
      }
    }, [initialValues, form])


    const uploadButton = (
      <div>
        {loading ? <LoadingOutlined /> : <PlusOutlined />}
        <div style={{ marginTop: 8 }}>上传图片</div>
      </div>
    )

    return (
      <Form form={form} layout="vertical">
        <Form.Item label="商品名称" name="name" rules={[{ required: true }]} className={styles.formItem}>
          <Input />
        </Form.Item>
        <Form.Item
          label="商品分类"
          name="category"
          rules={[{ required: true }]}
          className={styles.formItem}
        >
          <Select
            showSearch
            placeholder="选择分类"
            optionFilterProp="children"
            filterOption={(input, option) =>
              option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
            }
            notFoundContent={categoryLoading ? <Spin size="small" /> : null}
            virtual
            listHeight={250}
            loading={categoryLoading}
          >
            {categories.map(cate => (
              <Option
                key={cate.cateName}
                value={cate.cateName}
              >
                {cate.cateName}
              </Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item label="商品价格" name="price" rules={[{ required: true }]} className={styles.formItem}>
          <InputNumber min={0} style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item label="商品描述" name="goodsDesc" className={styles.formItem}>
          <Input.TextArea rows={3} />
        </Form.Item>
        <Form.Item
          label="商品图片"
          name="imgUrl"
          valuePropName="file"
          getValueFromEvent={e => e?.file?.response?.imgUrl}
          className={styles.formItem}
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
                style={{ width: '100%', maxHeight: '100%', objectFit: 'cover' }}
              />
            ) : (
              uploadButton
            )}
          </Upload>
        </Form.Item>
      </Form>
    )
  }

  const columns = [
    {
      title: '商品名称',
      dataIndex: 'name',
      width: 150,
    },
    {
      title: '商品分类',
      dataIndex: 'category',
      width: 150,
    },
    {
      title: '商品价格',
      dataIndex: 'price',
      width: 150,
    },
    {
      title: '商品描述',
      dataIndex: 'goodsDesc',
      width: 150,
    },
    {
      title: '商品图片',
      dataIndex: 'imgUrl',
      render: imgUrl => <Image src={imgUrl} width={60} style={{ objectFit: 'cover' }} />,
      width: 120
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <>
          <Button
            size="small"
            onClick={() => handleEdit(record)}
            style={{ marginRight: 8 }}
          >
            编辑
          </Button>
          <Popconfirm
            title="确认删除该商品？"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button size="small" danger>删除</Button>
          </Popconfirm>
        </>
      )
    }
  ]
  const getGoodsData = async () => {
    try {
      setLoading(true)
      const res = await getGoodsListApi(currentPage, pageSize)
      if (res?.data) {
        const formattedData = res.data.map(item => ({
          ...item,
          imgUrl: item.imgUrl.startsWith(baseURL) ? item.imgUrl : baseURL + item.imgUrl,
          key: item.id,
          description: `${item.id} - ${item.name}`
        }))
        setDataSource(formattedData)
        setTotal(res.total)
      }
    } catch (error) {
      message.error('获取商品列表失败')
      console.log(error);
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = record => {
    const rawData = {
      ...record,
      imgUrl: record.imgUrl.replace(baseURL, '') // 保存原始相对路径
    }
    setSelectedGoods(rawData)
    setEditVisible(true)
  }

  const handleDelete = async id => {
    try {
      await delGoodsApi(id)
      message.success('删除成功')
      getGoodsData()
    } catch (error) {
      console.log(error);
      message.error('删除失败')
    }
  }

  const handleEditSubmit = async () => {
    try {
      const values = await form.validateFields()
      // 合并原始数据和修改数据
      const payload = {
        ...selectedGoods,
        ...values,
        // 只保存文件名，不包含baseURL前缀 截取最后一根 / 后面的内容

        imgUrl: values.imgUrl ? values.imgUrl.split('/').pop() : selectedGoods.imgUrl
      }
      console.log(payload);

      await editGoodsApi(payload)
      message.success('更新成功')
      setEditVisible(false)
      getGoodsData()
    } catch (error) {
      console.log(error);
      message.error('更新失败')
    }
  }
  useEffect(() => {
    getGoodsData()
  }, [currentPage, pageSize]);

  useEffect(() => {
    getCategories()
  }, [])
  return (
    <>
      <p className="title">商品列表</p>
      <div className="main">
        <Table
          loading={loading}
          className={styles.customTable}
          columns={columns}
          dataSource={dataSource}

          pagination={{
            current: currentPage,
            pageSize,
            total,
            showSizeChanger: true,
            position: ['bottomCenter'],
            showQuickJumper: true,
            onChange: (page, size) => {
              setCurrentPage(page)
              setPageSize(size)
            }
          }}
          scroll={{ y: 500 }}
        />

        <Modal
          title="编辑商品"
          visible={editVisible}
          onCancel={() => {
            form.resetFields()
            setEditVisible(false)
          }}
          afterClose={() => {
            setImageUrl(null)
          }}
          onOk={handleEditSubmit}
          destroyOnClose

        >
          <EditForm form={form} initialValues={selectedGoods} />
        </Modal>
      </div>
    </>
  )
}