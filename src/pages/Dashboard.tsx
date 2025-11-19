import { useState } from 'react';
import { Card, Statistic, Progress, Table, Tag, Button, Space } from 'antd';
import { 
  Trash2, 
  TrendingUp, 
  AlertCircle, 
  Calendar,
  Plus,
  Eye,
  Edit,
  Delete
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

const Dashboard = () => {
  const navigate = useNavigate();
  const [foodWaste, setFoodWaste] = useState([
    {
      id: 1,
      name: 'Expired Vegetables',
      category: 'Vegetables',
      quantity: '5.2 kg',
      date: '2025-11-14',
      status: 'Pending',
      location: 'Kitchen'
    },
    {
      id: 2,
      name: 'Leftover Rice',
      category: 'Grains',
      quantity: '2.1 kg',
      date: '2025-11-13',
      status: 'Collected',
      location: 'Dining Hall'
    },
    {
      id: 3,
      name: 'Spoiled Fruits',
      category: 'Fruits',
      quantity: '3.5 kg',
      date: '2025-11-12',
      status: 'Processing',
      location: 'Storage'
    },
  ]);

  const columns = [
    {
      title: 'Food Item',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
    },
    {
      title: 'Quantity',
      dataIndex: 'quantity',
      key: 'quantity',
    },
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
    },
    {
      title: 'Location',
      dataIndex: 'location',
      key: 'location',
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
      }
    },
    {
      title: 'Actions',
      key: 'actions',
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
      <div className="space-y-8">
        {/* Header with Gradient Background */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary via-primary-dark to-primary p-8 shadow-xl">
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }}
          ></div>
          <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 drop-shadow-lg">
                Food Waste Dashboard
              </h1>
              <p className="text-white/90 text-lg">Monitor and manage your food waste efficiently</p>
            </div>
            <Button
              type="primary"
              icon={<Plus className="w-5 h-5" />}
              size="large"
              className="bg-white text-primary hover:bg-gray-100 border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-12 px-6 font-semibold"
              onClick={() => navigate('/waste/add')}
            >
              Add Waste Entry
            </Button>
          </div>
        </div>

        {/* Statistics Cards with Enhanced Design */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card 
            className="shadow-lg hover:shadow-2xl transition-all duration-300 border-0 bg-gradient-to-br from-white to-green-50 hover:scale-105"
            bodyStyle={{ padding: '24px' }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-primary/10">
                <Trash2 className="w-8 h-8 text-primary" />
              </div>
            </div>
            <Statistic
              title={<span className="text-gray-600 font-medium">Total Waste</span>}
              value={10.8}
              suffix="kg"
              valueStyle={{ color: '#1B8A5A', fontSize: '28px', fontWeight: 'bold' }}
            />
            <div className="mt-2 text-sm text-green-600 font-medium">↓ 12% from last month</div>
          </Card>
          
          <Card 
            className="shadow-lg hover:shadow-2xl transition-all duration-300 border-0 bg-gradient-to-br from-white to-blue-50 hover:scale-105"
            bodyStyle={{ padding: '24px' }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-blue-100">
                <TrendingUp className="w-8 h-8 text-blue-500" />
              </div>
            </div>
            <Statistic
              title={<span className="text-gray-600 font-medium">This Week</span>}
              value={5.2}
              suffix="kg"
              valueStyle={{ color: '#3b82f6', fontSize: '28px', fontWeight: 'bold' }}
            />
            <div className="mt-2 text-sm text-blue-600 font-medium">↑ 8% from last week</div>
          </Card>
          
          <Card 
            className="shadow-lg hover:shadow-2xl transition-all duration-300 border-0 bg-gradient-to-br from-white to-orange-50 hover:scale-105"
            bodyStyle={{ padding: '24px' }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-orange-100">
                <AlertCircle className="w-8 h-8 text-orange-500" />
              </div>
            </div>
            <Statistic
              title={<span className="text-gray-600 font-medium">Pending Items</span>}
              value={2}
              valueStyle={{ color: '#f97316', fontSize: '28px', fontWeight: 'bold' }}
            />
            <div className="mt-2 text-sm text-orange-600 font-medium">Requires attention</div>
          </Card>
          
          <Card 
            className="shadow-lg hover:shadow-2xl transition-all duration-300 border-0 bg-gradient-to-br from-white to-purple-50 hover:scale-105"
            bodyStyle={{ padding: '24px' }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-purple-100">
                <Calendar className="w-8 h-8 text-purple-500" />
              </div>
            </div>
            <Statistic
              title={<span className="text-gray-600 font-medium">Upcoming Pickups</span>}
              value={1}
              valueStyle={{ color: '#a855f7', fontSize: '28px', fontWeight: 'bold' }}
            />
            <div className="mt-2 text-sm text-purple-600 font-medium">Next: Tomorrow</div>
          </Card>
        </div>

        {/* Waste Reduction Progress */}
        <Card 
          className="shadow-lg border-0 bg-white"
          title={
            <div className="flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-primary to-primary-dark rounded-full"></div>
              <span className="text-xl font-bold text-gray-800">Waste Reduction Progress</span>
            </div>
          }
        >
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-gradient-to-r from-green-50 to-emerald-50 border border-green-100">
              <div className="flex justify-between mb-3">
                <span className="text-gray-700 font-semibold">Weekly Goal (10 kg)</span>
                <span className="text-primary font-bold text-lg">52%</span>
              </div>
              <Progress 
                percent={52} 
                strokeColor={{
                  '0%': '#1B8A5A',
                  '100%': '#10b981',
                }}
                strokeWidth={12}
                showInfo={false}
                className="mb-2"
              />
              <div className="text-sm text-gray-600">5.2 kg collected this week</div>
            </div>
            <div className="p-4 rounded-xl bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-100">
              <div className="flex justify-between mb-3">
                <span className="text-gray-700 font-semibold">Monthly Goal (50 kg)</span>
                <span className="text-blue-600 font-bold text-lg">22%</span>
              </div>
              <Progress 
                percent={22} 
                strokeColor={{
                  '0%': '#3b82f6',
                  '100%': '#06b6d4',
                }}
                strokeWidth={12}
                showInfo={false}
                className="mb-2"
              />
              <div className="text-sm text-gray-600">11 kg collected this month</div>
            </div>
          </div>
        </Card>

        {/* Recent Waste Entries */}
        <Card 
          className="shadow-lg border-0 bg-white"
          title={
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-1 h-6 bg-gradient-to-b from-primary to-primary-dark rounded-full"></div>
                <span className="text-xl font-bold text-gray-800">Recent Waste Entries</span>
              </div>
              <Button 
                type="primary" 
                onClick={() => navigate('/waste')}
                className="bg-primary hover:bg-primary-dark"
              >
                View All
              </Button>
            </div>
          }
        >
          <Table
            dataSource={foodWaste}
            columns={columns}
            rowKey="id"
            pagination={{ pageSize: 5 }}
            scroll={{ x: 'max-content' }}
            className="custom-table"
          />
        </Card>
      </div>
    </Layout>
  );
};

export default Dashboard;

