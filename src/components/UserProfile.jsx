// src/components/UserProfile.jsx
import React, { useState, useEffect } from 'react';
import { Card, Typography, Form, Input, Button, message, Divider, Space } from 'antd';
import { UserOutlined, MailOutlined, PhoneOutlined, HomeOutlined } from '@ant-design/icons';
import { useAuth } from '../contexts/AuthContext';
import { profileService } from '../services/firebaseService';
import '../styles/UserProfile.css';

const UserProfile = () => {
  const { currentUser } = useAuth();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form] = Form.useForm();

  useEffect(() => {
    const fetchUserData = async () => {
      if (currentUser) {
        try {
          const data = await profileService.getProfile(currentUser.uid);
          if (data) {
            setUserData(data);
            form.setFieldsValue({
              name: data.name || '',
              email: data.email || currentUser.email,
              phone: data.phone || '',
              address: data.address || ''
            });
          } else {
            // User document doesn't exist, set default values
            setUserData({});
            form.setFieldsValue({
              name: '',
              email: currentUser.email,
              phone: '',
              address: ''
            });
          }
        } catch (error) {
          message.error('Failed to fetch user data: ' + error.message);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchUserData();
  }, [currentUser, form]);

  const onFinish = async (values) => {
    if (!currentUser) return;

    try {
      setLoading(true);
      await profileService.saveProfile(currentUser.uid, {
        name: values.name || '',
        email: currentUser.email || '',
        phone: values.phone || '',
        address: values.address || ''
      });

      message.success('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      message.error('Failed to update profile: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading && !userData) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Typography.Title level={3}>Loading...</Typography.Title>
      </div>
    );
  }

  return (
    <div className="user-profile">
      <Card className="profile-card">
        <Typography.Title level={2} className="profile-title">
          User Profile
        </Typography.Title>

        <Divider />

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{
            name: '',
            email: currentUser?.email || '',
            phone: '',
            address: ''
          }}
        >
          <Form.Item
            label="Email"
            name="email"
          >
            <Input
              prefix={<MailOutlined />}
              disabled
              placeholder="Email cannot be changed"
            />
          </Form.Item>

          <Form.Item
            label="Full Name"
            name="name"
            rules={[{ required: true, message: 'Please enter your full name' }]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="Enter your full name"
            />
          </Form.Item>

          <Form.Item
            label="Phone Number"
            name="phone"
          >
            <Input
              prefix={<PhoneOutlined />}
              placeholder="Enter your phone number"
            />
          </Form.Item>

          <Form.Item
            label="Address"
            name="address"
          >
            <Input.TextArea
              prefix={<HomeOutlined />}
              rows={4}
              placeholder="Enter your address"
            />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit" loading={loading}>
                Save Profile
              </Button>
              <Button
                onClick={() => {
                  form.resetFields();
                  form.setFieldsValue({
                    name: userData?.name || '',
                    email: currentUser?.email || '',
                    phone: userData?.phone || '',
                    address: userData?.address || ''
                  });
                }}
              >
                Reset
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default UserProfile;