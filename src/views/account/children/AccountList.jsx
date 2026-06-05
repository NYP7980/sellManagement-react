import React, { useEffect, useRef, useState } from 'react';
import { Button, Form, Input, Popconfirm, Flex, Table, Radio, Pagination, message } from 'antd';
import dayjs from 'dayjs';

import AppModal from '@/components/AppModal'

import { userListApi, editUserApi, delUserApi } from '@/api/account'

import './AccountList.css'
import '@/assets/css/reset.css'
import '@/assets/css/public.css'

export default function AccountList() {
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [dataSource, setDataSource] = useState([
  ]);
  const [total, setTotal] = useState(0);
  const [currentEditUser, setCurrentEditUser] = useState(null);
  const deleteModalRef = useRef();
  const editModalRef = useRef();
  const editAccount = useRef();
  const [userGroup, setUserGroup] = useState('');


  const columns = [
    { title: '用户名', dataIndex: 'account' },
    { title: '用户组', dataIndex: 'userGroup' },
    { title: '创建时间', dataIndex: 'ctime' },
    {
      title: '操作', key: 'action', render: (_, record) => <>
        <Button onClick={() => {
          setCurrentEditUser(record);
          editModalRef.current?.showModal();
        }} type="primary">编辑</Button>
        <Button onClick={() => {
          setCurrentEditUser(record);
          deleteModalRef.current?.showModal();
        }} type="primary" danger>删除</Button>
      </>
    },
  ];
  const EditForm = ({ user }) => (
    <Form layout="vertical">
      <Form.Item label="用户名">
        <Input ref={editAccount} defaultValue={user?.account} />
      </Form.Item>
      <Form.Item label="用户组">
        <Radio.Group
          value={userGroup}
          onChange={e => setUserGroup(e.target.value)}
          options={[
            { value: '普通管理员', label: '普通牛马' },
            { value: '超级管理员', label: '超级牛马' },
          ]}
        />
      </Form.Item>
    </Form>
  );
  // 分页变化回调
  const getData = () => {
    userListApi(
      currentPage,
      pageSize
    ).then(res => {
      if (res.total !== undefined && res.total !== null) {
        message.success('获取数据成功！');
        // 格式化时间(map改变原数组)
        res.data.map(item => {
          item.ctime = dayjs(item.ctime).format('YYYY-MM-DD HH:mm:ss');
          return item;
        })
        setTotal(res.total);
        setDataSource(res.data);
        console.log(dataSource);

      } else {
        message.error(res.msg || '服务器异常，请稍后再试！');
        console.log(res);
      }
    }).catch(err => {
      message.error(err.msg || '服务器异常，请稍后再试！');
      console.log(err);
    })
  }


  const handlePaginationChange = (page, pageSize) => {
    setCurrentPage(page);
    setPageSize(pageSize);
  };
  const start = () => {
    setLoading(true);
    setTimeout(() => {
      setSelectedRowKeys([]);
      setLoading(false);
    }, 1000);
  };
  const onSelectChange = newSelectedRowKeys => {
    console.log('selectedRowKeys changed: ', newSelectedRowKeys);
    setSelectedRowKeys(newSelectedRowKeys);
  };
  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };
  const hasSelected = selectedRowKeys.length > 0;
  const paginationConfig = {
    position: ['bottomLeft'],
    current: currentPage,
    pageSize: pageSize,
    total: total,
    onChange: handlePaginationChange,
    showTotal: total => `共 ${total} 条`,
    pageSizeOptions: ['5', '10', '20', '50'],
    showSizeChanger: true,
    showQuickJumper: true,
  };
  const handleEdit = () => {
    const formData = {
      id: currentEditUser.id,
      account: editAccount.current.input.value,
      userGroup: userGroup,
    }

    editUserApi(formData).then(res => {
      if (res.code == 0) {
        message.success(res.msg || '编辑成功！');
        getData(); 
      } else{
        message.error(res.msg || '编辑失败！');
      }
    }).catch(err => {
      message.error(err.msg || '编辑失败！');
    })
  }
  const handleDele = async () => {
    const res = await delUserApi(currentEditUser.id);
    if (res.code == 0) {
      message.success(res.msg || '删除成功！');
    } else {
      message.error(res.msg || '删除失败！');
    }
    getData();
  }

  useEffect(() => {
    getData()
  }, [currentPage, pageSize])

  useEffect(() => {
    if (currentEditUser) {
      setUserGroup(currentEditUser.userGroup);
    }
  }, [currentEditUser]);
  return (
    <>

      <p className='title'>账号列表</p>
      <div className="main">
        <Flex gap="middle" vertical>
          <Flex align="center" gap="middle">
            <Button type="primary" onClick={start} disabled={!hasSelected} loading={loading}>
              批量删除
            </Button>
            {hasSelected ? `Selected ${selectedRowKeys.length} items` : null}
          </Flex>
          <Table pagination={paginationConfig} rowSelection={rowSelection} columns={columns}
            dataSource={dataSource}
          />
        </Flex>
      </div>

      <AppModal
        ref={deleteModalRef}
        content="确定要删除该用户吗？"
        onConfirm={() => handleDele(currentEditUser?.id)}
      />

      <AppModal
        ref={editModalRef}
        title="编辑用户"
        onConfirm={() => handleEdit(currentEditUser)}
      >
        <EditForm user={currentEditUser} />
      </AppModal>
    </>
  )
}
