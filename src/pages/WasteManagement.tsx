import React, { useState } from 'react';
import { Card, Tabs, Typography, Button, Space } from 'antd';
import { BarChart3, Settings, Zap, TrendingUp, Plus, Camera } from 'lucide-react';
import WasteActionCenter from '../components/WasteActionCenter';
import WasteDashboard from '../components/WasteDashboard';
import SimpleUpload from '../components/SimpleUpload';
import WasteEntry from '../components/WasteEntry';
import SimpleCamera from '../components/SimpleCamera';

const { Title, Paragraph } = Typography;

const WasteManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const tabItems = [
    {
      key: 'dashboard',
      label: (
        <Space>
          <BarChart3 className="w-4 h-4" />
          Dashboard
        </Space>
      ),
      children: <WasteDashboard />
    },
    {
      key: 'entry',
      label: (
        <Space>
          <Plus className="w-4 h-4" />
          Add Waste
        </Space>
      ),
      children: <WasteEntry />
    },
    {
      key: 'camera',
      label: (
        <Space>
          <Camera className="w-4 h-4" />
          Camera
        </Space>
      ),
      children: <SimpleCamera />
    },
    {
      key: 'detect',
      label: (
        <Space>
          <Zap className="w-4 h-4" />
          Detect Food
        </Space>
      ),
      children: <SimpleUpload />
    },
    {
      key: 'actions',
      label: (
        <Space>
          <Settings className="w-4 h-4" />
          Take Action
        </Space>
      ),
      children: <WasteActionCenter />
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <Title level={2} className="mb-0">
                🗑️ Food Waste Management System
              </Title>
              <Paragraph className="mb-0 text-gray-600">
                AI-powered waste detection and smart action management
              </Paragraph>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">45.2kg</div>
                <div className="text-sm text-gray-500">Waste Managed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">$156</div>
                <div className="text-sm text-gray-500">Money Saved</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Quick Actions */}
        <Card className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <Title level={4} className="mb-1">🚀 Quick Actions</Title>
              <Text type="secondary">Common waste management tasks</Text>
            </div>
            
            <Space>
              <Button 
                type="primary" 
                icon={<Plus className="w-4 h-4" />}
                onClick={() => setActiveTab('entry')}
              >
                Add Waste Entry
              </Button>
              <Button 
                icon={<Camera className="w-4 h-4" />}
                onClick={() => setActiveTab('camera')}
              >
                Use Camera
              </Button>
              <Button 
                icon={<Zap className="w-4 h-4" />}
                onClick={() => setActiveTab('detect')}
              >
                Detect Food
              </Button>
              <Button 
                icon={<TrendingUp className="w-4 h-4" />}
                onClick={() => setActiveTab('dashboard')}
              >
                View Analytics
              </Button>
            </Space>
          </div>
        </Card>

        {/* Main Tabs */}
        <Card>
          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            items={tabItems}
            size="large"
          />
        </Card>
      </div>

      {/* Footer */}
      <div className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="text-center text-gray-500">
            <Paragraph className="mb-0">
              🌍 Powered by AI • 📊 Smart Analytics • ♻️ Sustainable Actions
            </Paragraph>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WasteManagement;