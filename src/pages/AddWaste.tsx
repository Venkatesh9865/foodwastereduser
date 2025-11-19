import { useState } from 'react';
import { Form, Input, Select, DatePicker, InputNumber, Button, Card, message, Tabs } from 'antd';
import { Save, ArrowLeft, Camera } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import CameraDetector from '../components/CameraDetector';
import { Detection } from '../services/api';
import dayjs from 'dayjs';

const { TextArea } = Input;

const AddWaste = () => {
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('manual');
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const onFinish = async (values: any) => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      message.success('Waste entry added successfully!');
      navigate('/waste');
    }, 1000);
  };

  // Auto-fill form based on detection results
  const handleAutoFill = (detections: Detection[]) => {
    if (detections.length === 0) return;

    // Get the first detection (or most confident one)
    const primaryDetection = detections.reduce((prev, current) => 
      (current.confidence > prev.confidence) ? current : prev
    );

    // Map detection category to form category
    const categoryMap: Record<string, string> = {
      'vegetables': 'Vegetables',
      'fruits': 'Fruits',
      'breads': 'Bakery',
    };

    // Auto-fill form fields
    form.setFieldsValue({
      name: primaryDetection.item.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()),
      category: categoryMap[primaryDetection.category] || 'Other',
      quantity: 1.0, // Default quantity
    });

    message.info('Form auto-filled from detection results!');
    setActiveTab('manual'); // Switch to manual tab to show filled form
  };

  const handleDetectionComplete = (result: any) => {
    if (result.success && result.detections) {
      handleAutoFill(result.detections);
    }
  };

  return (
    <Layout>
      <div className="p-4 md:p-6">
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center gap-4">
            <Button
              icon={<ArrowLeft className="w-4 h-4" />}
              onClick={() => navigate('/waste')}
            >
              Back
            </Button>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Add Waste Entry</h1>
              <p className="text-gray-600 mt-1">Record a new food waste entry</p>
            </div>
          </div>

          {/* Tabs for Manual Entry and Camera Detection */}
          <Card>
            <Tabs
              activeKey={activeTab}
              onChange={setActiveTab}
              items={[
                {
                  key: 'camera',
                  label: (
                    <span>
                      <Camera className="w-4 h-4 inline mr-2" />
                      Camera Detection
                    </span>
                  ),
                  children: (
                    <div className="mt-4">
                      <CameraDetector
                        onDetectionComplete={handleDetectionComplete}
                        autoFillForm={handleAutoFill}
                      />
                    </div>
                  ),
                },
                {
                  key: 'manual',
                  label: 'Manual Entry',
                  children: (
                    <Form
                      form={form}
                      layout="vertical"
                      onFinish={onFinish}
                      size="large"
                      autoComplete="off"
                      className="mt-4"
                    >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Form.Item
                  name="name"
                  label="Food Item Name"
                  rules={[{ required: true, message: 'Please enter food item name!' }]}
                >
                  <Input placeholder="e.g., Expired Vegetables" />
                </Form.Item>

                <Form.Item
                  name="category"
                  label="Category"
                  rules={[{ required: true, message: 'Please select category!' }]}
                >
                  <Select placeholder="Select category">
                    <Select.Option value="Vegetables">Vegetables</Select.Option>
                    <Select.Option value="Fruits">Fruits</Select.Option>
                    <Select.Option value="Grains">Grains</Select.Option>
                    <Select.Option value="Bakery">Bakery</Select.Option>
                    <Select.Option value="Dairy">Dairy</Select.Option>
                    <Select.Option value="Meat">Meat</Select.Option>
                    <Select.Option value="Other">Other</Select.Option>
                  </Select>
                </Form.Item>

                <Form.Item
                  name="quantity"
                  label="Quantity (kg)"
                  rules={[{ required: true, message: 'Please enter quantity!' }]}
                >
                  <InputNumber
                    placeholder="0.0"
                    min={0}
                    step={0.1}
                    className="w-full"
                    formatter={(value) => `${value} kg`}
                    parser={(value) => value!.replace(' kg', '')}
                  />
                </Form.Item>

                <Form.Item
                  name="date"
                  label="Date"
                  rules={[{ required: true, message: 'Please select date!' }]}
                  initialValue={dayjs()}
                >
                  <DatePicker className="w-full" />
                </Form.Item>

                <Form.Item
                  name="location"
                  label="Location"
                  rules={[{ required: true, message: 'Please enter location!' }]}
                >
                  <Select placeholder="Select location">
                    <Select.Option value="Kitchen">Kitchen</Select.Option>
                    <Select.Option value="Dining Hall">Dining Hall</Select.Option>
                    <Select.Option value="Storage">Storage</Select.Option>
                    <Select.Option value="Pantry">Pantry</Select.Option>
                    <Select.Option value="Other">Other</Select.Option>
                  </Select>
                </Form.Item>

                <Form.Item
                  name="reason"
                  label="Reason for Waste"
                  rules={[{ required: true, message: 'Please select reason!' }]}
                >
                  <Select placeholder="Select reason">
                    <Select.Option value="Expired">Expired</Select.Option>
                    <Select.Option value="Spoiled">Spoiled</Select.Option>
                    <Select.Option value="Leftover">Leftover</Select.Option>
                    <Select.Option value="Stale">Stale</Select.Option>
                    <Select.Option value="Damaged">Damaged</Select.Option>
                    <Select.Option value="Other">Other</Select.Option>
                  </Select>
                </Form.Item>
              </div>

              <Form.Item
                name="notes"
                label="Additional Notes"
              >
                <TextArea
                  rows={4}
                  placeholder="Any additional information about this waste entry..."
                />
              </Form.Item>

              <Form.Item>
                <div className="flex gap-4 justify-end">
                  <Button onClick={() => navigate('/waste')}>
                    Cancel
                  </Button>
                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={loading}
                    icon={<Save className="w-4 h-4" />}
                    className="bg-primary hover:bg-primary-dark"
                  >
                    Save Entry
                  </Button>
                </div>
              </Form.Item>
            </Form>
                  ),
                },
              ]}
            />
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default AddWaste;


