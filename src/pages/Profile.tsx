import { Card, Form, Input, Button, Avatar, Divider } from 'antd';
import { User, Mail, Phone, MapPin, Save } from 'lucide-react';
import Layout from '../components/Layout';

const Profile = () => {
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    console.log('Profile updated:', values);
  };

  return (
    <Layout>
      <div className="p-4 md:p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Profile Settings</h1>
            <p className="text-gray-600 mt-1">Manage your account information</p>
          </div>

          {/* Profile Card */}
          <Card>
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <Avatar size={120} className="bg-primary flex items-center justify-center">
                <User className="w-16 h-16 text-white" />
              </Avatar>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">John Doe</h2>
                <p className="text-gray-600 mb-4">john.doe@example.com</p>
                <Button type="primary" className="bg-primary hover:bg-primary-dark">
                  Change Photo
                </Button>
              </div>
            </div>
          </Card>

          {/* Personal Information */}
          <Card title="Personal Information">
            <Form
              form={form}
              layout="vertical"
              onFinish={onFinish}
              initialValues={{
                fullName: 'John Doe',
                email: 'john.doe@example.com',
                phone: '+1 234 567 8900',
                address: '123 Main Street, City, State 12345',
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Form.Item
                  name="fullName"
                  label="Full Name"
                  rules={[{ required: true, message: 'Please enter your full name!' }]}
                >
                  <Input prefix={<User className="w-4 h-4 text-gray-400" />} />
                </Form.Item>

                <Form.Item
                  name="email"
                  label="Email"
                  rules={[
                    { required: true, message: 'Please enter your email!' },
                    { type: 'email', message: 'Please enter a valid email!' }
                  ]}
                >
                  <Input prefix={<Mail className="w-4 h-4 text-gray-400" />} />
                </Form.Item>

                <Form.Item
                  name="phone"
                  label="Phone Number"
                  rules={[{ required: true, message: 'Please enter your phone number!' }]}
                >
                  <Input prefix={<Phone className="w-4 h-4 text-gray-400" />} />
                </Form.Item>

                <Form.Item
                  name="address"
                  label="Address"
                  rules={[{ required: true, message: 'Please enter your address!' }]}
                >
                  <Input prefix={<MapPin className="w-4 h-4 text-gray-400" />} />
                </Form.Item>
              </div>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  icon={<Save className="w-4 h-4" />}
                  className="bg-primary hover:bg-primary-dark"
                >
                  Save Changes
                </Button>
              </Form.Item>
            </Form>
          </Card>

          {/* Account Settings */}
          <Card title="Account Settings">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-semibold text-gray-800">Change Password</h3>
                  <p className="text-sm text-gray-600">Update your password to keep your account secure</p>
                </div>
                <Button>Change Password</Button>
              </div>
              <Divider />
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-semibold text-gray-800">Notification Preferences</h3>
                  <p className="text-sm text-gray-600">Manage how you receive notifications</p>
                </div>
                <Button>Manage</Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;


