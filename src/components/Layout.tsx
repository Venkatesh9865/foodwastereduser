import { ReactNode } from 'react';
import { Layout as AntLayout, Menu, Avatar, Dropdown } from 'antd';
import { 
  LayoutDashboard, 
  UtensilsCrossed, 
  Calendar,
  BarChart3,
  Settings,
  LogOut,
  User
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const { Header, Sider, Content } = AntLayout;

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      key: '/dashboard',
      icon: <LayoutDashboard className="w-5 h-5" />,
      label: 'Dashboard',
    },
    {
      key: '/waste',
      icon: <UtensilsCrossed className="w-5 h-5" />,
      label: 'Food Waste',
    },
    {
      key: '/schedule',
      icon: <Calendar className="w-5 h-5" />,
      label: 'Schedule',
    },
    {
      key: '/analytics',
      icon: <BarChart3 className="w-5 h-5" />,
      label: 'Analytics',
    },
  ];

  const userMenuItems = [
    {
      key: 'profile',
      icon: <User className="w-4 h-4" />,
      label: 'Profile',
    },
    {
      key: 'settings',
      icon: <Settings className="w-4 h-4" />,
      label: 'Settings',
    },
    {
      type: 'divider' as const,
    },
    {
      key: 'logout',
      icon: <LogOut className="w-4 h-4" />,
      label: 'Logout',
      danger: true,
    },
  ];

  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key);
  };

  const handleUserMenuClick = ({ key }: { key: string }) => {
    if (key === 'logout') {
      navigate('/login');
    } else if (key === 'profile') {
      navigate('/profile');
    } else if (key === 'settings') {
      navigate('/settings');
    }
  };

  return (
    <AntLayout className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sider
        breakpoint="lg"
        collapsedWidth="0"
        className="bg-gradient-to-b from-white to-gray-50 shadow-2xl fixed left-0 top-0 h-full z-50 border-r border-gray-200"
        width={280}
        trigger={null}
      >
        <div className="h-20 flex items-center justify-center border-b border-gray-200 bg-gradient-to-r from-primary to-primary-dark">
          <div className="flex items-center gap-3">
            <div className="text-3xl animate-pulse">♻️</div>
            <span className="text-2xl font-bold text-white drop-shadow-lg">WasteSmart</span>
          </div>
        </div>
        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={handleMenuClick}
          className="border-r-0 h-full pt-4 bg-transparent"
          style={{
            backgroundColor: 'transparent',
          }}
        />
        <div className="absolute bottom-0 w-full p-4 border-t border-gray-200 bg-white">
          <div className="text-xs text-gray-500 text-center">
            © 2025 WasteSmart
          </div>
        </div>
      </Sider>
      <AntLayout className="md:ml-[280px]">
        <Header className="bg-white/80 backdrop-blur-lg shadow-md px-4 md:px-8 flex items-center justify-between sticky top-0 z-40 border-b border-gray-200">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-gray-800 hidden md:block bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">
              Food Waste Management
            </h2>
            <h2 className="text-xl font-bold text-primary md:hidden">
              WasteSmart
            </h2>
          </div>
          <Dropdown
            menu={{ items: userMenuItems, onClick: handleUserMenuClick }}
            placement="bottomRight"
          >
            <div className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded-xl transition-all duration-200 hover:shadow-md">
              <Avatar 
                size="large" 
                className="bg-gradient-to-br from-primary to-primary-dark shadow-md"
              >
                U
              </Avatar>
              <div className="hidden md:block">
                <div className="text-sm font-semibold text-gray-800">User</div>
                <div className="text-xs text-gray-500">Admin</div>
              </div>
            </div>
          </Dropdown>
        </Header>
        <Content className="bg-gradient-to-br from-gray-50 via-white to-gray-50 min-h-screen">
          <div className="p-4 md:p-8">
            {children}
          </div>
        </Content>
      </AntLayout>
    </AntLayout>
  );
};

export default Layout;

