import { Card, Statistic, Row, Col, Progress } from 'antd';
import { TrendingDown, TrendingUp, DollarSign, Target } from 'lucide-react';
import Layout from '../components/Layout';

const Analytics = () => {
  return (
    <Layout>
      <div className="p-4 md:p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Analytics & Reports</h1>
          <p className="text-gray-600 mt-1">Track your waste reduction progress</p>
        </div>

        {/* Key Metrics */}
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Total Waste Saved"
                value={45.8}
                suffix="kg"
                prefix={<TrendingDown className="w-6 h-6 text-green-500" />}
                valueStyle={{ color: '#10b981' }}
              />
              <div className="text-sm text-gray-500 mt-2">↓ 12% from last month</div>
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Cost Saved"
                value={1250}
                prefix={<DollarSign className="w-6 h-6 text-blue-500" />}
                valueStyle={{ color: '#3b82f6' }}
              />
              <div className="text-sm text-gray-500 mt-2">↑ 8% from last month</div>
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Goal Achievement"
                value={78}
                suffix="%"
                prefix={<Target className="w-6 h-6 text-purple-500" />}
                valueStyle={{ color: '#a855f7' }}
              />
              <div className="text-sm text-gray-500 mt-2">22% remaining</div>
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="Efficiency Rate"
                value={85}
                suffix="%"
                prefix={<TrendingUp className="w-6 h-6 text-orange-500" />}
                valueStyle={{ color: '#f97316' }}
              />
              <div className="text-sm text-gray-500 mt-2">↑ 5% from last month</div>
            </Card>
          </Col>
        </Row>

        {/* Progress Cards */}
        <Row gutter={[16, 16]}>
          <Col xs={24} lg={12}>
            <Card title="Weekly Progress">
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700">Waste Reduction</span>
                    <span className="font-semibold">65%</span>
                  </div>
                  <Progress percent={65} strokeColor="#10b981" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700">Collection Efficiency</span>
                    <span className="font-semibold">82%</span>
                  </div>
                  <Progress percent={82} strokeColor="#3b82f6" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700">Processing Rate</span>
                    <span className="font-semibold">58%</span>
                  </div>
                  <Progress percent={58} strokeColor="#a855f7" />
                </div>
              </div>
            </Card>
          </Col>
          <Col xs={24} lg={12}>
            <Card title="Monthly Goals">
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700">Reduce Waste by 30%</span>
                    <span className="font-semibold">78%</span>
                  </div>
                  <Progress percent={78} strokeColor="#10b981" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700">Increase Recycling</span>
                    <span className="font-semibold">65%</span>
                  </div>
                  <Progress percent={65} strokeColor="#3b82f6" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700">Cost Reduction</span>
                    <span className="font-semibold">90%</span>
                  </div>
                  <Progress percent={90} strokeColor="#f97316" />
                </div>
              </div>
            </Card>
          </Col>
        </Row>

        {/* Category Breakdown */}
        <Card title="Waste by Category">
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={12} md={6}>
              <Card className="text-center">
                <div className="text-3xl font-bold text-green-600">35%</div>
                <div className="text-gray-600 mt-2">Vegetables</div>
              </Card>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Card className="text-center">
                <div className="text-3xl font-bold text-blue-600">25%</div>
                <div className="text-gray-600 mt-2">Fruits</div>
              </Card>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Card className="text-center">
                <div className="text-3xl font-bold text-purple-600">20%</div>
                <div className="text-gray-600 mt-2">Grains</div>
              </Card>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Card className="text-center">
                <div className="text-3xl font-bold text-orange-600">20%</div>
                <div className="text-gray-600 mt-2">Other</div>
              </Card>
            </Col>
          </Row>
        </Card>
      </div>
    </Layout>
  );
};

export default Analytics;

