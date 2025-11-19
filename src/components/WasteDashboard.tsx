import { useState } from 'react';
import { Card, Row, Col, Statistic, Progress, Timeline, Badge, Typography, Space } from 'antd';
import { TrendingUp, TrendingDown, Recycle, Trash2, Heart, Leaf } from 'lucide-react';

const { Title, Text } = Typography;

const WasteDashboard = () => {
  const [stats] = useState({
    totalWaste: 45.2,
    recycled: 28.5,
    donated: 8.7,
    composted: 6.8,
    disposed: 1.2,
    savedMoney: 156,
    co2Saved: 23.4
  });

  const recentActions = [
    { type: 'recycle', item: 'Plastic bottles', time: '2 hours ago', status: 'completed' },
    { type: 'donate', item: 'Canned food', time: '1 day ago', status: 'scheduled' },
    { type: 'compost', item: 'Vegetable scraps', time: '2 days ago', status: 'completed' },
    { type: 'dispose', item: 'Expired dairy', time: '3 days ago', status: 'completed' }
  ];

  const getActionIcon = (type: string) => {
    const icons = {
      recycle: <Recycle className="w-4 h-4 text-green-500" />,
      donate: <Heart className="w-4 h-4 text-blue-500" />,
      compost: <Leaf className="w-4 h-4 text-yellow-500" />,
      dispose: <Trash2 className="w-4 h-4 text-red-500" />
    };
    return icons[type as keyof typeof icons];
  };

  const getActionColor = (type: string) => {
    const colors = {
      recycle: 'green',
      donate: 'blue', 
      compost: 'gold',
      dispose: 'red'
    };
    return colors[type as keyof typeof colors];
  };

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Total Waste Managed"
              value={stats.totalWaste}
              suffix="kg"
              prefix={<TrendingUp className="w-4 h-4 text-green-500" />}
              valueStyle={{ color: '#3f8600' }}
            />
          </Card>
        </Col>
        
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Money Saved"
              value={stats.savedMoney}
              prefix="$"
              suffix={<TrendingUp className="w-4 h-4 text-blue-500" />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="CO₂ Reduced"
              value={stats.co2Saved}
              suffix="kg"
              prefix={<Leaf className="w-4 h-4 text-green-500" />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Waste Diverted"
              value={((stats.totalWaste - stats.disposed) / stats.totalWaste * 100).toFixed(1)}
              suffix="%"
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        {/* Waste Breakdown */}
        <Col xs={24} lg={12}>
          <Card>
            <Title level={4}>♻️ Waste Breakdown</Title>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <Text>Recycled</Text>
                  <Text strong>{stats.recycled} kg</Text>
                </div>
                <Progress 
                  percent={(stats.recycled / stats.totalWaste * 100)} 
                  strokeColor="#52c41a"
                  showInfo={false}
                />
              </div>
              
              <div>
                <div className="flex justify-between mb-1">
                  <Text>Donated</Text>
                  <Text strong>{stats.donated} kg</Text>
                </div>
                <Progress 
                  percent={(stats.donated / stats.totalWaste * 100)} 
                  strokeColor="#1890ff"
                  showInfo={false}
                />
              </div>
              
              <div>
                <div className="flex justify-between mb-1">
                  <Text>Composted</Text>
                  <Text strong>{stats.composted} kg</Text>
                </div>
                <Progress 
                  percent={(stats.composted / stats.totalWaste * 100)} 
                  strokeColor="#faad14"
                  showInfo={false}
                />
              </div>
              
              <div>
                <div className="flex justify-between mb-1">
                  <Text>Disposed</Text>
                  <Text strong>{stats.disposed} kg</Text>
                </div>
                <Progress 
                  percent={(stats.disposed / stats.totalWaste * 100)} 
                  strokeColor="#ff4d4f"
                  showInfo={false}
                />
              </div>
            </div>
          </Card>
        </Col>

        {/* Recent Actions */}
        <Col xs={24} lg={12}>
          <Card>
            <Title level={4}>📋 Recent Actions</Title>
            <Timeline
              items={recentActions.map(action => ({
                dot: getActionIcon(action.type),
                children: (
                  <div>
                    <div className="flex justify-between items-start">
                      <div>
                        <Text strong className="capitalize">{action.type}</Text>
                        <br />
                        <Text type="secondary">{action.item}</Text>
                      </div>
                      <Badge 
                        color={getActionColor(action.type)}
                        text={action.status}
                      />
                    </div>
                    <Text className="text-xs text-gray-400">{action.time}</Text>
                  </div>
                )
              }))}
            />
          </Card>
        </Col>
      </Row>

      {/* Impact Summary */}
      <Card>
        <Title level={4}>🌍 Environmental Impact</Title>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={8}>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl mb-2">🌱</div>
              <Text strong className="text-green-600">Trees Saved</Text>
              <br />
              <Text className="text-2xl font-bold text-green-600">12</Text>
            </div>
          </Col>
          
          <Col xs={24} sm={8}>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl mb-2">💧</div>
              <Text strong className="text-blue-600">Water Saved</Text>
              <br />
              <Text className="text-2xl font-bold text-blue-600">450L</Text>
            </div>
          </Col>
          
          <Col xs={24} sm={8}>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl mb-2">⚡</div>
              <Text strong className="text-purple-600">Energy Saved</Text>
              <br />
              <Text className="text-2xl font-bold text-purple-600">89 kWh</Text>
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default WasteDashboard;