import React, { useState } from 'react';
import { Layout, Menu, Button, Typography, Space } from 'antd';
import { UserOutlined, AppstoreOutlined, FileTextOutlined, HomeOutlined, LoginOutlined, LogoutOutlined } from '@ant-design/icons';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../styles/MainLayout.css';

const { Header, Content, Footer } = Layout;
const { Title } = Typography;

const MainLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const { currentUser, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  // Define menu items based on authentication state
  const menuItems = currentUser
    ? [
        {
          key: '/dashboard',
          label: <Link to="/dashboard">Home</Link>,
          icon: <HomeOutlined />,
        },
        {
          key: '/register',
          label: <Link to="/register">Register</Link>,
          icon: <FileTextOutlined />,
        },
        {
          key: '/course-details',
          label: <Link to="/course-details">Courses</Link>,
          icon: <AppstoreOutlined />,
        },
        {
          key: '/profile',
          label: <Link to="/profile">Profile</Link>,
          icon: <UserOutlined />,
        },
      ]
    : [
        {
          key: '/login',
          label: <Link to="/login">Login</Link>,
          icon: <LoginOutlined />,
        },
      ];

  return (
    <Layout style={{ minHeight: '100vh' }} className="main-layout">
      <Header className="layout-header">
        <div className="logo">
          <Title level={3} style={{ color: 'white', margin: 0 }}>
            Student Portal
          </Title>
        </div>
        <Space>
          {currentUser && (
            <span style={{ color: 'white', marginRight: 16 }}>
              Welcome, {currentUser.email}
            </span>
          )}
          {currentUser ? (
            <Button type="text" icon={<LogoutOutlined />} onClick={handleLogout} style={{ color: 'white' }}>
              Logout
            </Button>
          ) : (
            <Button type="primary" icon={<LoginOutlined />}>
              <Link to="/login">Login</Link>
            </Button>
          )}
        </Space>
      </Header>

      <Layout>
        {currentUser && (
          <Menu
            theme="light"
            mode="horizontal"
            selectedKeys={[location.pathname]}
            items={menuItems}
            style={{ flex: 1, minWidth: 0 }}
          />
        )}

        <Content style={{ padding: '24px', margin: '24px 16px 0', minHeight: 280 }}>
          {children}
        </Content>
      </Layout>

      <Footer style={{ textAlign: 'center' }}>
        Student Portal ©{new Date().getFullYear()} Created with Ant Design
      </Footer>
    </Layout>
  );
};

export default MainLayout;