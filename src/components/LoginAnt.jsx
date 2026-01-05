import React, { useState } from 'react';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Checkbox, Form, Input, Card, Row, Col, Typography, message, Divider } from 'antd';
import { useAuth } from '../contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/LoginAnt.css';

const { Title, Text } = Typography;

const LoginAnt = () => {
  const [loading, setLoading] = useState(false);
  const { login, loginWithGoogle, resetPassword } = useAuth();
  const navigate = useNavigate();

  const onFinish = async (values) => {
    setLoading(true);
    try {
      await login(values.email, values.password);
      message.success('Login successful!');
      navigate('/dashboard');
    } catch (error) {
      message.error('Login failed: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      await loginWithGoogle();
      message.success('Login successful!');
      navigate('/dashboard');
    } catch (error) {
      message.error('Google login failed: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (values) => {
    if (!values.email) {
      message.error('Please enter your email');
      return;
    }

    try {
      await resetPassword(values.email);
      message.success('Password reset email sent!');
    } catch (error) {
      message.error('Failed to reset password: ' + error.message);
    }
  };

  return (
    <Row justify="center" align="middle" className="login-page">
      <Col xs={20} sm={16} md={12} lg={8} xl={6}>
        <Card className="login-card">
          <div className="login-header">
            <Title level={2} className="login-title">Welcome Back</Title>
            <Text type="secondary">Please sign in to your account</Text>
          </div>

          <Form
            name="login"
            initialValues={{ remember: true }}
            onFinish={onFinish}
            autoComplete="off"
            layout="vertical"
          >
            <Form.Item
              label="Email"
              name="email"
              rules={[{ required: true, message: 'Please input your email!' }, { type: 'email', message: 'Please enter a valid email!' }]}
            >
              <Input prefix={<UserOutlined />} placeholder="Enter your email" />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              rules={[{ required: true, message: 'Please input your password!' }]}
            >
              <Input.Password prefix={<LockOutlined />} placeholder="Enter your password" />
            </Form.Item>

            <Form.Item name="remember" valuePropName="checked">
              <Checkbox>Remember me</Checkbox>
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" loading={loading} block>
                Sign In
              </Button>
            </Form.Item>

            <Form.Item>
              <Button
                type="default"
                onClick={handleGoogleLogin}
                loading={loading}
                block
              >
                Sign in with Google
              </Button>
            </Form.Item>

            <Divider>or</Divider>

            <div className="login-footer">
              <Text type="secondary">
                Don't have an account? <Link to="/signup">Sign up</Link>
              </Text>
              <Form
                name="forgot-password"
                onFinish={handleForgotPassword}
                layout="inline"
                style={{ marginTop: 16 }}
              >
                <Form.Item name="email" rules={[{ type: 'email' }]}>
                  <Input placeholder="Enter your email" />
                </Form.Item>
                <Form.Item>
                  <Button type="link" htmlType="submit">
                    Forgot password?
                  </Button>
                </Form.Item>
              </Form>
            </div>
          </Form>
        </Card>
      </Col>
    </Row>
  );
};

export default LoginAnt;