// import React, {useEffect, useRef, useState } from 'react';
// import { SearchOutlined } from '@ant-design/icons';
// import { Button, Input, Space, Table } from 'antd';
// import Highlighter from 'react-highlight-words';

// import {getOrderDetailApi,getOrderListApi,editOrderApi} from '@/api/order'
// export default function OrderMana() {
//   const [searchText, setSearchText] = useState('');
//   const [searchedColumn, setSearchedColumn] = useState('');
//   const searchInput = useRef(null);

//   const [currentPage, setCurrentPage] = useState(1);
//   const [pageSize, setPageSize] = useState(10);
//   const [total, setTotal] = useState(0);
//   const [dataSource, setDataSource] = useState([])
  
//   const handlePaginationChange = (page, pageSize) => {
//     setCurrentPage(page);
//     setPageSize(pageSize);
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
//   const handleSearch = (selectedKeys, confirm, dataIndex) => {
//     confirm();
//     setSearchText(selectedKeys[0]);
//     setSearchedColumn(dataIndex);
//   };
//   const handleReset = clearFilters => {
//     clearFilters();
//     setSearchText('');
//   };
//   const getColumnSearchProps = dataIndex => ({
//     filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters, close }) => (
//       <div style={{ padding: 8 }} onKeyDown={e => e.stopPropagation()}>
//         <Input
//           ref={searchInput}
//           placeholder={`Search ${dataIndex}`}
//           value={selectedKeys[0]}
//           onChange={e => setSelectedKeys(e.target.value ? [e.target.value] : [])}
//           onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
//           style={{ marginBottom: 8, display: 'block' }}
//         />
//         <Space>
//           <Button
//             type="primary"
//             onClick={() => handleSearch(selectedKeys, confirm, dataIndex)}
//             icon={<SearchOutlined />}
//             size="small"
//             style={{ width: 90 }}
//           >
//             Search
//           </Button>
//           <Button
//             onClick={() => clearFilters && handleReset(clearFilters)}
//             size="small"
//             style={{ width: 90 }}
//           >
//             Reset
//           </Button>
//           <Button
//             type="link"
//             size="small"
//             onClick={() => {
//               confirm({ closeDropdown: false });
//               setSearchText(selectedKeys[0]);
//               setSearchedColumn(dataIndex);
//             }}
//           >
//             Filter
//           </Button>
//           <Button
//             type="link"
//             size="small"
//             onClick={() => {
//               close();
//             }}
//           >
//             close
//           </Button>
//         </Space>
//       </div>
//     ),
//     filterIcon: filtered => <SearchOutlined style={{ color: filtered ? '#1677ff' : undefined }} />,
//     onFilter: (value, record) =>
//       record[dataIndex].toString().toLowerCase().includes(value.toLowerCase()),
//     filterDropdownProps: {
//       onOpenChange(open) {
//         if (open) {
//           setTimeout(() => {
//             var _a;
//             return (_a = searchInput.current) === null || _a === void 0 ? void 0 : _a.select();
//           }, 100);
//         }
//       },
//     },
//     render: text =>
//       searchedColumn === dataIndex ? (
//         <Highlighter
//           highlightStyle={{ backgroundColor: '#ffc069', padding: 0 }}
//           searchWords={[searchText]}
//           autoEscape
//           textToHighlight={text ? text.toString() : ''}
//         />
//       ) : (
//         text
//       ),
//   });
//   useEffect(() => {
//     // getData()
//   }, [currentPage, pageSize])
//   const columns = [
//     Object.assign(
//       { title: 'Name', dataIndex: 'name', key: 'name', width: '30%' },
//       getColumnSearchProps('name'),
//     ),
//     Object.assign(
//       { title: 'Age', dataIndex: 'age', key: 'age', width: '20%' },
//       getColumnSearchProps('age'),
//     ),
//     Object.assign(
//       Object.assign(
//         { title: 'Address', dataIndex: 'address', key: 'address' },
//         getColumnSearchProps('address'),
//       ),
//       {
//         sorter: (a, b) => a.address.length - b.address.length,
//         sortDirections: ['descend', 'ascend'],
//       },
//     ),
//   ];
//   return (
//     <>
//     <p className="title">订单管理</p>
//     <div className="main">
//         <Table  pagination={paginationConfig} columns={columns} dataSource={dataSource} />
//     </div>
//     </>
//   )
// }
import React, { useState, useEffect, useRef } from 'react';
import { 
  Button, 
  Table, 
  Form, 
  Input, 
  Select, 
  DatePicker, 
  Modal, 
  Space,
  Tag,
  message
} from 'antd';
import { SearchOutlined, EyeOutlined, EditOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { 
  getOrderDetailApi,getOrderListApi,editOrderApi
} from '@/api/order';

const { RangePicker } = DatePicker;
const { Option } = Select;

const OrderForm = ({ form, isEdit }) => {
  const formItems = [
    { label: '订单号', name: 'orderNo', rules: [{ required: true }] },
    { label: '下单时间', name: 'orderTime', rules: [{ required: true }] },
    { label: '联系电话', name: 'phone', rules: [{ required: true }] },
    { label: '收货人', name: 'consignee', rules: [{ required: true }] },
    { label: '送货地址', name: 'deliverAddress', rules: [{ required: true }] },
    { label: '送达时间', name: 'deliveryTime' },
    { label: '备注', name: 'remarks' },
    { label: '订单金额', name: 'orderAmount', rules: [{ type: 'number' }] },
    { 
      label: '订单状态', 
      name: 'orderState',
      component: (
        <Select>
          <Option value="已受理">已受理</Option>
          <Option value="派送中">派送中</Option>
          <Option value="已完成">已完成</Option>
        </Select>
      )
    }
  ];

  return (
    <Form form={form} layout="vertical">
      {formItems.map((item) => (
        <Form.Item
          key={item.name}
          label={item.label}
          name={item.name}
          rules={item.rules}
        >
          {item.component || <Input disabled={!isEdit} />}
        </Form.Item>
      ))}
    </Form>
  );
};

export default function OrderMana() {
  const [form] = Form.useForm();
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [params, setParams] = useState({
    currentPage: 1,
    pageSize: 5,
    orderNo: '',
    consignee: '',
    phone: '',
    orderState: undefined,
    date: []
  });
  const [modalVisible, setModalVisible] = useState(false);
  const [currentOrder, setCurrentOrder] = useState(null);
  const [isEdit, setIsEdit] = useState(false);

  const statusOptions = [
    { value: '已受理', color: 'blue' },
    { value: '派送中', color: 'orange' },
    { value: '已完成', color: 'green' }
  ];

  const fetchData = async () => {
    try {
      const { currentPage, pageSize, date, ...rest } = params;
      const formattedParams = {
        
        currentPage,
        pageSize,
        ...rest,
        date: date.map(d => dayjs(d).format('YYYY-MM-DD HH:mm:ss'))
      };
      const res = await getOrderListApi(formattedParams);
      if (res.total !== null && res.total!== undefined) {
        message.success('获取订单成功');
        setData(res.data);
        setTotal(res.total); 
      }else{
        message.error('获取订单失败');
        console.log(res);
      }
    } catch (error) {
      console.error('获取订单失败:', error);
      message.error('获取订单失败,请检查网络连接');
    }
  };

  const handleSearch = (key, value) => {
    setParams(prev => ({
      ...prev,
      [key]: value,
      currentPage: 1
    }));
  };

  const handleTableChange = (pagination, filters) => {
    setParams(prev => ({
      ...prev,
      currentPage: pagination.current,
      pageSize: pagination.pageSize,
      ...filters
    }));
  };

  const showDetail = async (id) => {
    try {
      const res = await getOrderDetailApi(id);
      setCurrentOrder(res.data);
      form.setFieldsValue(res.data);
      setIsEdit(false);
      setModalVisible(true);
    } catch (error) {
      console.error('获取详情失败:', error);
    }
  };

  const handleEdit = async () => {
    try {
      const values = await form.validateFields();
      await editOrderApi({ ...currentOrder, ...values });
      await fetchData();
      setModalVisible(false);
      message.success('修改成功');
    } catch (error) {
      console.error('修改失败:', error);
    }
  };

  const getColumnSearchProps = (dataIndex, placeholder) => ({
    filterDropdown: ({ setSelectedKeys, confirm }) => (
      <div style={{ padding: 8 }}>
        <Input
          placeholder={placeholder}
          onChange={e => setSelectedKeys(e.target.value ? [e.target.value] : [])}
          onPressEnter={() => confirm()}
          style={{ width: 188, marginBottom: 8 }}
        />
        <Button
          type="primary"
          onClick={() => confirm()}
          size="small"
          icon={<SearchOutlined />}
        >
          搜索
        </Button>
      </div>
    ),
    onFilter: (value, record) =>
      record[dataIndex].toString().toLowerCase().includes(value.toLowerCase()),
  });

  const columns = [
    {
      title: '订单号',
      dataIndex: 'orderNo',
      ...getColumnSearchProps('orderNo', '输入订单号'),
      sorter: (a, b) => a.orderNo.localeCompare(b.orderNo)
    },
    {
      title: '下单时间',
      dataIndex: 'orderTime',
      render: text => dayjs(text).format('YYYY-MM-DD HH:mm')
    },
    {
      title: '联系电话',
      dataIndex: 'phone',
      ...getColumnSearchProps('phone', '输入手机号')
    },
    {
      title: '收货人',
      dataIndex: 'consignee',
      ...getColumnSearchProps('consignee', '输入收货人')
    },
    {
      title: '订单状态',
      dataIndex: 'orderState',
      filters: statusOptions.map(opt => ({ text: opt.value, value: opt.value })),
      render: text => {
        const status = statusOptions.find(opt => opt.value === text);
        return <Tag color={status?.color}>{text}</Tag>;
      }
    },
    {
      title: '操作',
      render: (_, record) => (
        <Space>
          <Button 
            icon={<EyeOutlined />} 
            onClick={() => showDetail(record.id)}
          />
          <Button 
            icon={<EditOutlined />}
            disabled={record.orderState === '已完成'}
            onClick={() => {
              setIsEdit(true);
              showDetail(record.id);
            }}
          />
        </Space>
      )
    }
  ];

  useEffect(() => {
    fetchData();
  }, [params]);

  return (
    <div className="order-manager">
      <div className="filter-bar">
        <Select
          placeholder="订单状态"
          style={{ width: 120 }}
          onChange={value => handleSearch('orderState', value)}
          allowClear
        >
          {statusOptions.map(opt => (
            <Option key={opt.value} value={opt.value}>
              {opt.value}
            </Option>
          ))}
        </Select>

        <RangePicker
          showTime
          format="YYYY-MM-DD HH:mm"
          onChange={dates => handleSearch('date', dates)}
        />
      </div>

      <Table
        columns={columns}
        dataSource={data}
        pagination={{
          current: params.currentPage,
          pageSize: params.pageSize,
          total,
          showSizeChanger: true,
          pageSizeOptions: ['5', '10', '20']
        }}
        onChange={handleTableChange}
        rowKey="id"
      />

      <Modal
        title={`订单详情 - ${currentOrder?.orderNo}`}
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={isEdit && [
          <Button key="cancel" onClick={() => setModalVisible(false)}>
            取消
          </Button>,
          <Button key="submit" type="primary" onClick={handleEdit}>
            保存修改
          </Button>
        ]}
        width={600}
      >
        <OrderForm form={form} isEdit={isEdit} />
      </Modal>
    </div>
  );
}