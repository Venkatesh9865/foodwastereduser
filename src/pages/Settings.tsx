import { Card, Switch, Button, Divider, Select, Radio } from 'antd';
import { Bell, Shield, Globe, Moon, Sun } from 'lucide-react';
import Layout from '../components/Layout';
import { useState } from 'react';

const Settings = () => {
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
  });

  const [theme, setTheme] = useState('light');

  return (
    <Layout>
      <div className="p-4 md:p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Settings</h1>
            <p className="text-gray-600 mt-1">Manage your application settings</p>
          </div>

          {/* Notifications */}
          <Card
            title={
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                <span>Notifications</span>
              </div>
            }
          >
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-semibold text-gray-800">Email Notifications</h3>
                  <p className="text-sm text-gray-600">Receive notifications via email</p>
                </div>
                <Switch
                  checked={notifications.email}
                  onChange={(checked) =>
                    setNotifications({ ...notifications, email: checked })
                  }
                />
              </div>
              <Divider />
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-semibold text-gray-800">Push Notifications</h3>
                  <p className="text-sm text-gray-600">Receive push notifications</p>
                </div>
                <Switch
                  checked={notifications.push}
                  onChange={(checked) =>
                    setNotifications({ ...notifications, push: checked })
                  }
                />
              </div>
              <Divider />
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-semibold text-gray-800">SMS Notifications</h3>
                  <p className="text-sm text-gray-600">Receive notifications via SMS</p>
                </div>
                <Switch
                  checked={notifications.sms}
                  onChange={(checked) =>
                    setNotifications({ ...notifications, sms: checked })
                  }
                />
              </div>
            </div>
          </Card>

          {/* Privacy & Security */}
          <Card
            title={
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                <span>Privacy & Security</span>
              </div>
            }
          >
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-semibold text-gray-800">Two-Factor Authentication</h3>
                  <p className="text-sm text-gray-600">Add an extra layer of security</p>
                </div>
                <Button>Enable</Button>
              </div>
              <Divider />
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-semibold text-gray-800">Data Export</h3>
                  <p className="text-sm text-gray-600">Download your data</p>
                </div>
                <Button>Export</Button>
              </div>
            </div>
          </Card>

          {/* Appearance */}
          <Card
            title={
              <div className="flex items-center gap-2">
                {theme === 'light' ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
                <span>Appearance</span>
              </div>
            }
          >
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">Theme</h3>
                <Radio.Group
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                >
                  <Radio value="light">Light</Radio>
                  <Radio value="dark">Dark</Radio>
                  <Radio value="auto">Auto</Radio>
                </Radio.Group>
              </div>
              <Divider />
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">Language</h3>
                <Select
                  defaultValue="en"
                  className="w-full md:w-48"
                  options={[
                    { value: 'en', label: 'English' },
                    { value: 'es', label: 'Spanish' },
                    { value: 'fr', label: 'French' },
                  ]}
                />
              </div>
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Settings;


