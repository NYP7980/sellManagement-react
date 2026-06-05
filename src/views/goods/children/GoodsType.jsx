// import React,{useState,useEffect} from 'react'
// import { Button, Flex, Table ,message} from 'antd';
// import {getCateInfoApi,delCateInfoApi,addCateInfoApi,editCateInfoApi} from '@/api/goods'

// export default function GoodsType() {
//   const [selectedRowKeys, setSelectedRowKeys] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [pageSize, setPageSize] = useState(5);
//   const [total, setTotal] = useState(0);
//   const [dataSource,setDataSource] = useState([null])
//   const handlePaginationChange = (page, pageSize) => {
//     setCurrentPage(page);
//     setPageSize(pageSize);
//     start();
//   };
//   const paginationConfig = {
//     position: ['bottomLeft'],
//     current: currentPage,
//     pageSize: pageSize,
//     total: total,
//     onChange: handlePaginationChange,
//     showTotal: total => `共 ${total} 条`,
//     pageSizeOptions: ['5', '10', '20', '50'],
//     showSizeChanger: true,
//     showQuickJumper: true,
//   };
//   const columns = [
//     { title: '序号', dataIndex: 'id' },
//     { title: '类名', dataIndex: 'cateName' },
//     { title: '启用', dataIndex: 'state' },
//     { title: '操作', key: 'tags', render: () => 
//     <>
//       <Button type="primary">修改</Button>
//       <Button danger type="primary">删除</Button>
//     </> },
//   ];
//   const getData = async () => {
    
//       await getCateInfoApi(currentPage,pageSize).then(res => {
//         console.log(res); 
//         if (res.total !== null) {
//           setTotal(res.total);
//           setDataSource(res.data);
//           message.success('获取数据成功！');
//         }
//       })
//   }
//   const start = () => {
//     setLoading(true);
//     getData();
//   };

//   const onSelectChange = newSelectedRowKeys => {
//     console.log('selectedRowKeys changed: ', newSelectedRowKeys);
//     setSelectedRowKeys(newSelectedRowKeys);
//   };
//   const rowSelection = {
//     selectedRowKeys,
//     onChange: onSelectChange,
//   };
//   useEffect(() => {
//     start(); 
//   },[])
//   return (
//     <>
//       <p className='title'>分类管理</p>
      
//       <div className="main">
//         <Flex gap="middle" vertical>
//           <Table pagination={paginationConfig} rowSelection={rowSelection} columns={columns} dataSource={dataSource} />
//         </Flex>
//         <Button type="primary">添加分类</Button>
//       </div>
//     </>
//   )
// }
import React, { useState, useEffect } from 'react';
import { Button, Flex, Table, message, Modal, Form, Input, Switch, Pagination } from 'antd';
import { getCateInfoApi, delCateInfoApi, addCateInfoApi, editCateInfoApi } from '@/api/goods';

export default function GoodsType() {
  const [form] = Form.useForm();
  const [dataSource, setDataSource] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [total, setTotal] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  // 表格列配置
  const columns = [
    {
      title: '序号',
      dataIndex: 'id',
      align: 'center',
      width: 100,
    },
    {
      title: '类名',
      dataIndex: 'cateName',
      align: 'center',
    },
    {
      title: '启用',
      dataIndex: 'state',
      align: 'center',
      width: 120,
      render: (state) => (
        <Switch 
          checkedChildren="开" 
          unCheckedChildren="关" 
          checked={state}
          disabled
        />
      ),
    },
    {
      title: '操作',
      align: 'center',
      width: 200,
      render: (_, record) => (
        <Flex gap="small" justify="center">
          <Button 
            type="link" 
            style={{ color: '#1890ff' }}
            onClick={() => showEditModal(record)}
          >
            修改
          </Button>
          <Button 
            type="link" 
            danger
            onClick={() => handleDelete(record.id)}
          >
            删除
          </Button>
        </Flex>
      ),
    },
  ];

  // 获取数据
  const fetchData = async () => {
    try {
      const res = await getCateInfoApi(currentPage, pageSize);
      if (res.total !== null&&res.total!== undefined) {
        message.success('获取数据成功');
        setDataSource(res.data);
        setTotal(res.total);
      }
    } catch (error) {
      message.error('获取数据失败');
      console.log(error);
      
    }
  };

  // 删除分类
  const handleDelete = async (id) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除该分类吗？',
      async onOk() {
        try {
          const res = await delCateInfoApi(id);
          if (res.code === 0) {
            message.success('删除成功');
            fetchData();
          }
        } catch (error) {
          message.error('删除失败');
          console.log(error);
          
        }
      },
    });
  };

  // 显示编辑模态框
  const showEditModal = (record) => {
    form.setFieldsValue({
      cateName: record.cateName,
      state: record.state,
    });
    setEditId(record.id);
    setModalVisible(true);
  };

  // 提交表单
  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      const api = editId ? editCateInfoApi : addCateInfoApi;
      const params = editId ? { id: editId, ...values } : values;

      const res = await api(params);
      if (res.code === 0) {
        message.success(editId ? '修改成功' : '添加成功');
        setModalVisible(false);
        fetchData();
      }
    } catch (error) {
      message.error('操作失败');
      console.log(error);
      
    } finally {
      setLoading(false);
    }
  };

  // 分页变化处理
  const handlePageChange = (page, size) => {
    setCurrentPage(page);
    setPageSize(size);
  };

  useEffect(() => {
    fetchData();
  }, [currentPage, pageSize]);

  return (
    <div style={{ padding: 24, background: '#fff' }}>
      <p className='title'>分类管理</p>
      
      <Table
        rowKey="id"
        columns={columns}
        dataSource={dataSource}
        pagination={false}
        bordered
      />

      <Flex justify="space-between" align="center" style={{ marginTop: 24 }}>
        <Button 
          type="primary" 
          style={{ width: 100 }}
          onClick={() => {
            form.resetFields();
            setEditId(null);
            setModalVisible(true);
          }}
        >
          添加分类
        </Button>

        <Flex gap="middle">
          <Pagination
            current={currentPage}
            pageSize={pageSize}
            total={total}
            onChange={handlePageChange}
            showSizeChanger={false}
            showQuickJumper={{
              goButton: (
                <Button size="small" type="primary" style={{ marginLeft: 8 }}>
                  前往
                </Button>
              ),
            }}
            showTotal={(total) => (
              <span style={{ marginRight: 16 }}>5条/页 共{total}条</span>
            )}
          />
        </Flex>
      </Flex>

      {/* 分类表单模态框 */}
      <Modal
        title={editId ? "修改分类" : "添加分类"}
        open={modalVisible}
        onOk={handleSubmit}
        onCancel={() => setModalVisible(false)}
        confirmLoading={loading}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item
            label="分类名称"
            name="cateName"
            rules={[{ required: true, message: '请输入分类名称' }]}
          >
            <Input placeholder="例如：热销商品" />
          </Form.Item>
          <Form.Item
            label="启用状态"
            name="state"
            valuePropName="checked"
          >
            <Switch checkedChildren="启用" unCheckedChildren="停用" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}