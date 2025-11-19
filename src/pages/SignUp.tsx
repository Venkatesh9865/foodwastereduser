import { useState } from 'react';
import { Form, Input, Button } from 'antd';
import { Mail, Lock, User, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SignUp = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onFinish = async (values: any) => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Green Header Section with Enhanced Design */}
      <div className="bg-gradient-to-br from-primary via-primary-dark to-primary md:w-1/3 lg:w-2/5 h-64 md:h-auto flex flex-col items-center justify-center p-8 relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        ></div>
        <div className="relative z-10 text-center">
          <div className="text-7xl mb-6 animate-bounce">♻️</div>
          <h1 className="text-white text-5xl md:text-6xl font-bold mb-3 drop-shadow-2xl">WasteSmart</h1>
          <p className="text-white text-base md:text-lg opacity-95 font-medium">Smart Waste Management</p>
          <div className="mt-8 flex items-center justify-center gap-2 text-white/80">
            <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
            <span className="text-sm">Join thousands of users</span>
          </div>
        </div>
      </div>

      {/* White Form Section with Enhanced Design */}
      <div className="flex-1 bg-white rounded-t-3xl md:rounded-none -mt-12 md:mt-0 flex items-center justify-center p-6 md:p-12 overflow-y-auto shadow-2xl md:shadow-none">
        <div className="w-full max-w-md py-8">
          <div className="mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Create Account
            </h2>
            <p className="text-gray-600 text-lg">Sign up to get started with WasteSmart</p>
          </div>

          <Form
            name="signup"
            onFinish={onFinish}
            layout="vertical"
            size="large"
            autoComplete="off"
          >
            <Form.Item
              name="fullName"
              rules={[{ required: true, message: 'Please input your full name!' }]}
            >
              <Input
                prefix={<User className="w-4 h-4 text-gray-400" />}
                placeholder="Enter your full name"
                className="h-14 rounded-xl"
              />
            </Form.Item>

            <Form.Item
              name="email"
              rules={[
                { required: true, message: 'Please input your email!' },
                { type: 'email', message: 'Please enter a valid email!' }
              ]}
            >
              <Input
                prefix={<Mail className="w-4 h-4 text-gray-400" />}
                placeholder="Enter your email"
                className="h-14 rounded-xl"
              />
            </Form.Item>

            <Form.Item
              name="phone"
              rules={[{ required: true, message: 'Please input your phone number!' }]}
            >
              <Input
                prefix={<Phone className="w-4 h-4 text-gray-400" />}
                placeholder="Enter your phone number"
                className="h-14 rounded-xl"
              />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[{ required: true, message: 'Please input your password!' }]}
            >
              <Input.Password
                prefix={<Lock className="w-4 h-4 text-gray-400" />}
                placeholder="Create a password"
                className="h-14 rounded-xl"
              />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                className="w-full h-14 bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary rounded-xl font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]"
              >
                Sign Up
              </Button>
            </Form.Item>
          </Form>

          <div className="text-center mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or</span>
              </div>
            </div>
            <div className="mt-6 text-gray-600">
              Already have an account?{' '}
              <button
                onClick={() => navigate('/login')}
                className="text-primary font-semibold hover:text-primary-dark transition-colors duration-200 underline decoration-2 underline-offset-4"
              >
                Login
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;

