import React, { useState } from 'react';
import { LockOutlined, UserOutlined, MailOutlined } from '@ant-design/icons';
import { Button, Form, Input, Card, Row, Col, Typography, message, Divider } from 'antd';
import { useAuth } from '../contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/SignupAnt.css';

const { Title, Text } = Typography;

const SignupAnt = () => {
  const [loading, setLoading] = useState(false);
  const { signup, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const onFinish = async (values) => {
    if (values.password !== values.confirmPassword) {
      message.error('Passwords do not match!');
      return;
    }

    setLoading(true);
    try {
      await signup(values.email, values.password);
      message.success('Account created successfully!');
      navigate('/dashboard');
    } catch (error) {
      message.error('Signup failed: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setLoading(true);
    try {
      await loginWithGoogle();
      message.success('Account created successfully!');
      navigate('/dashboard');
    } catch (error) {
      message.error('Google signup failed: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Row justify="center" align="middle" className="signup-page">
      <Col xs={20} sm={16} md={12} lg={8} xl={6}>
        <Card className="signup-card">
          <div className="signup-header">
            <Title level={2} className="signup-title">Create Account</Title>
            <Text type="secondary">Join us and start your learning journey</Text>
          </div>

          <Form
            name="signup"
            onFinish={onFinish}
            autoComplete="off"
            layout="vertical"
          >
            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: 'Please input your email!' },
                { type: 'email', message: 'Please enter a valid email!' }
              ]}
            >
              <Input prefix={<MailOutlined />} placeholder="Enter your email" />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              rules={[
                { required: true, message: 'Please input your password!' },
                { min: 6, message: 'Password must be at least 6 characters!' }
              ]}
            >
              <Input.Password prefix={<LockOutlined />} placeholder="Enter your password" />
            </Form.Item>

            <Form.Item
              label="Confirm Password"
              name="confirmPassword"
              dependencies={['password']}
              rules={[
                { required: true, message: 'Please confirm your password!' },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('password') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error('Passwords do not match!'));
                  },
                }),
              ]}
            >
              <Input.Password prefix={<LockOutlined />} placeholder="Confirm your password" />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" loading={loading} block>
                Sign Up
              </Button>
            </Form.Item>

            <Form.Item>
              <Button
                type="default"
                onClick={handleGoogleSignup}
                loading={loading}
                block
              >
                Sign up with Google
              </Button>
            </Form.Item>

            <Divider>or</Divider>

            <div className="signup-footer">
              <Text type="secondary">
                Already have an account? <Link to="/login">Sign in</Link>
              </Text>
            </div>
          </Form>
        </Card>
      </Col>
    </Row>
  );
};

export default SignupAnt;