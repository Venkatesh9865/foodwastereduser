import { useState } from 'react';
import { Card, Calendar, Badge, Modal, Form, Select, Input, TimePicker, Button, message, Typography } from 'antd';
import { Clock, MapPin, Truck, Bell } from 'lucide-react';
import type { Dayjs } from 'dayjs';

const { Title, Text } = Typography;

interface ScheduledAction {
  date: string;
  type: 'pickup' | 'donation' | 'recycling';
  title: string;
  location: string;
  time: string;
  status: 'scheduled' | 'confirmed' | 'completed';
}

const WasteScheduler = () => {
  const [selectedDate, setSelectedDate] = useState<Dayjs | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();
  
  const [scheduledActions, setScheduledActions] = useState<ScheduledAction[]>([
    {
      date: '2024-01-15',
      type: 'pickup',
      title: 'General Waste Pickup',
      location: 'Front Door',
      time: '08:00',
      status: 'scheduled'
    },
    {
      date: '2024-01-17',
      type: 'donation',
      title: 'Food Bank Donation',
      location: 'Community Center',
      time: '14:00',
      status: 'confirmed'
    },
    {
      date: '2024-01-20',
      type: 'recycling',
      title: 'Recycling Collection',
      location: 'Curbside',
      time: '09:00',
      status: 'scheduled'
    }
  ]);

  const getListData = (value: Dayjs) => {
    const dateStr = value.format('YYYY-MM-DD');
    return scheduledActions.filter(action => action.date === dateStr);
  };

  const dateCellRender = (value: Dayjs) => {
    const listData = getListData(value);
    return (
      <div className="space-y-1">
        {listData.map((item, index) => (
          <Badge
            key={index}
            status={item.status === 'completed' ? 'success' : 'processing'}
            text={
              <span className="text-xs">
                {item.type === 'pickup' && '🚛'}
                {item.type === 'donation' && '🤝'}
                {item.type === 'recycling' && '♻️'}
                {item.title.split(' ')[0]}
              </span>
            }
          />
        ))}
      </div>
    );
  };

  const onSelect = (value: Dayjs) => {
    setSelectedDate(value);
    setModalVisible(true);
  };

  const handleSchedule = async (values: any) => {
    const newAction: ScheduledAction = {
      date: selectedDate?.format('YYYY-MM-DD') || '',
      type: values.type,
      title: values.title,
      location: values.location,
      time: values.time.format('HH:mm'),
      status: 'scheduled'
    };

    setScheduledActions([...scheduledActions, newAction]);
    message.success('Action scheduled successfully!');
    setModalVisible(false);
    form.resetFields();
  };

  const getTypeIcon = (type: string) => {
    const icons = {
      pickup: <Truck className="w-4 h-4" />,
      donation: <MapPin className="w-4 h-4" />,
      recycling: <Bell className="w-4 h-4" />
    };
    return icons[type as keyof typeof icons];
  };

  const getTypeColor = (type: string) => {
    const colors = {
      pickup: '#ff4d4f',
      donation: '#1890ff',
      recycling: '#52c41a'
    };
    return colors[type as keyof typeof colors];
  };

  return (
    <div className="space-y-6">
      <Card>
        <Title level={4}>📅 Waste Management Schedule</Title>
        <Text type="secondary">
          Schedule pickups, donations, and recycling activities
        </Text>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2">
          <Card>
            <Calendar
              dateCellRender={dateCellRender}
              onSelect={onSelect}
            />
          </Card>
        </div>

        {/* Upcoming Actions */}
        <div>
          <Card>
            <Title level={5}>🔔 Upcoming Actions</Title>
            <div className="space-y-3">
              {scheduledActions
                .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                .slice(0, 5)
                .map((action, index) => (
                  <Card key={index} size="small" className="border-l-4"
                        style={{ borderLeftColor: getTypeColor(action.type) }}>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        {getTypeIcon(action.type)}
                        <Text strong className="text-sm">{action.title}</Text>
                      </div>
                      
                      <div className="space-y-1">
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <Clock className="w-3 h-3" />
                          {action.date} at {action.time}
                        </div>
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <MapPin className="w-3 h-3" />
                          {action.location}
                        </div>
                      </div>
                      
                      <Badge 
                        status={action.status === 'completed' ? 'success' : 'processing'}
                        text={action.status}
                        className="text-xs"
                      />
                    </div>
                  </Card>
                ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Schedule Modal */}
      <Modal
        title={`Schedule Action for ${selectedDate?.format('MMMM D, YYYY')}`}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSchedule}
        >
          <Form.Item
            name="type"
            label="Action Type"
            rules={[{ required: true, message: 'Please select action type' }]}
          >
            <Select placeholder="Select action type">
              <Select.Option value="pickup">🚛 Waste Pickup</Select.Option>
              <Select.Option value="donation">🤝 Food Donation</Select.Option>
              <Select.Option value="recycling">♻️ Recycling Collection</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="title"
            label="Title"
            rules={[{ required: true, message: 'Please enter title' }]}
          >
            <Input placeholder="e.g., Weekly Pickup" />
          </Form.Item>

          <Form.Item
            name="location"
            label="Location"
            rules={[{ required: true, message: 'Please enter location' }]}
          >
            <Select placeholder="Select location">
              <Select.Option value="Front Door">🚪 Front Door</Select.Option>
              <Select.Option value="Curbside">🛣️ Curbside</Select.Option>
              <Select.Option value="Community Center">🏢 Community Center</Select.Option>
              <Select.Option value="Recycling Center">♻️ Recycling Center</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="time"
            label="Time"
            rules={[{ required: true, message: 'Please select time' }]}
          >
            <TimePicker format="HH:mm" className="w-full" />
          </Form.Item>

          <Form.Item>
            <div className="flex gap-2 justify-end">
              <Button onClick={() => setModalVisible(false)}>
                Cancel
              </Button>
              <Button type="primary" htmlType="submit">
                Schedule
              </Button>
            </div>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default WasteScheduler;