import { useState } from 'react';
import { Card, Table, Tag, Button, Space, Input, Select, DatePicker } from 'antd';
import { Search, Plus, Eye, Edit, Delete } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import dayjs from 'dayjs';

const { RangePicker } = DatePicker;

const FoodWaste = () => {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const [foodWaste, setFoodWaste] = useState([
    {
      id: 1,
      name: 'Expired Vegetables',
      category: 'Vegetables',
      quantity: '5.2 kg',
      date: '2025-11-14',
      status: 'Pending',
      location: 'Kitchen',
      reason: 'Expired'
    },
    {
      id: 2,
      name: 'Leftover Rice',
      category: 'Grains',
      quantity: '2.1 kg',
      date: '2025-11-13',
      status: 'Collected',
      location: 'Dining Hall',
      reason: 'Leftover'
    },
    {
      id: 3,
      name: 'Spoiled Fruits',
      category: 'Fruits',
      quantity: '3.5 kg',
      date: '2025-11-12',
      status: 'Processing',
      location: 'Storage',
      reason: 'Spoiled'
    },
    {
      id: 4,
      name: 'Stale Bread',
      category: 'Bakery',
      quantity: '1.8 kg',
      date: '2025-11-11',
      status: 'Completed',
      location: 'Kitchen',
      reason: 'Stale'
    },
  ]);

  const columns = [
    {
      title: 'Food Item',
      dataIndex: 'name',
      key: 'name',
      filteredValue: searchText ? [searchText] : null,
      onFilter: (value: any, record: any) =>
        record.name.toLowerCase().includes(value.toLowerCase()),
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
      filters: [
        { text: 'Vegetables', value: 'Vegetables' },
        { text: 'Fruits', value: 'Fruits' },
        { text: 'Grains', value: 'Grains' },
        { text: 'Bakery', value: 'Bakery' },
      ],
      onFilter: (value: any, record: any) => record.category === value,
    },
    {
      title: 'Quantity',
      dataIndex: 'quantity',
      key: 'quantity',
      sorter: (a: any, b: any) => parseFloat(a.quantity) - parseFloat(b.quantity),
    },
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
      sorter: (a: any, b: any) => dayjs(a.date).unix() - dayjs(b.date).unix(),
    },
    {
      title: 'Location',
      dataIndex: 'location',
      key: 'location',
    },
    {
      title: 'Reason',
      dataIndex: 'reason',
      key: 'reason',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const colorMap: any = {
          'Pending': 'orange',
          'Collected': 'blue',
          'Processing': 'purple',
          'Completed': 'green'
        };
        return <Tag color={colorMap[status]}>{status}</Tag>;
      },
      filters: [
        { text: 'Pending', value: 'Pending' },
        { text: 'Collected', value: 'Collected' },
        { text: 'Processing', value: 'Processing' },
        { text: 'Completed', value: 'Completed' },
      ],
      onFilter: (value: any, record: any) => record.status === value,
    },
    {
      title: 'Actions',
      key: 'actions',
      fixed: 'right' as const,
      render: (_: any, record: any) => (
        <Space>
          <Button type="link" icon={<Eye className="w-4 h-4" />} />
          <Button type="link" icon={<Edit className="w-4 h-4" />} />
          <Button type="link" danger icon={<Delete className="w-4 h-4" />} />
        </Space>
      )
    },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header with Gradient */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary via-primary-dark to-primary p-6 md:p-8 shadow-xl">
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }}
          ></div>
          <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 drop-shadow-lg">
                Food Waste Management
              </h1>
              <p className="text-white/90 text-lg">Track and manage all food waste entries</p>
            </div>
            <Button
              type="primary"
              icon={<Plus className="w-5 h-5" />}
              size="large"
              className="bg-white text-primary hover:bg-gray-100 border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-12 px-6 font-semibold"
              onClick={() => navigate('/waste/add')}
            >
              Add Entry
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card className="shadow-lg border-0 bg-white">
          <div className="flex flex-col md:flex-row gap-4">
            <Input
              placeholder="Search food items..."
              prefix={<Search className="w-4 h-4 text-gray-400" />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="flex-1"
              size="large"
            />
            <Select
              placeholder="Filter by category"
              value={filterCategory}
              onChange={setFilterCategory}
              className="w-full md:w-48"
              size="large"
              options={[
                { value: 'all', label: 'All Categories' },
                { value: 'Vegetables', label: 'Vegetables' },
                { value: 'Fruits', label: 'Fruits' },
                { value: 'Grains', label: 'Grains' },
                { value: 'Bakery', label: 'Bakery' },
              ]}
            />
            <RangePicker size="large" className="w-full md:w-64" />
          </div>
        </Card>

        {/* Table */}
        <Card className="shadow-lg border-0 bg-white">
          <Table
            dataSource={foodWaste.filter(item => 
              filterCategory === 'all' || item.category === filterCategory
            )}
            columns={columns}
            rowKey="id"
            pagination={{ pageSize: 10, showSizeChanger: true }}
            scroll={{ x: 'max-content' }}
          />
        </Card>
      </div>
    </Layout>
  );
};

export default FoodWaste;

