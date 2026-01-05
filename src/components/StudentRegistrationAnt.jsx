import React, { useState, useRef } from 'react';
import { Form, Input, Select, DatePicker, InputNumber, Button, Card, Row, Col, Typography, message, Steps, Divider, Space } from 'antd';
import { UserOutlined, MailOutlined, PhoneOutlined, HomeOutlined, CalendarOutlined, FieldNumberOutlined } from '@ant-design/icons';
import { studentService, userStudentService } from '../services/firebaseService';
import { generateStudentId } from '../utils/studentIdGenerator';
import StudentIdCard from './StudentIdCard';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import dayjs from 'dayjs';
import '../styles/StudentRegistrationAnt.css';

const { Title, Text } = Typography;
const { Option } = Select;
const { Step } = Steps;

const StudentRegistrationAnt = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [registeredStudent, setRegisteredStudent] = useState(null);
  const [loading, setLoading] = useState(false);
  const idCardRef = useRef();

  const steps = [
    {
      title: 'Personal Info',
      content: 'Fill in your personal details',
    },
    {
      title: 'Course Details',
      content: 'Select your course and timing',
    },
    {
      title: 'Contact Info',
      content: 'Provide contact information',
    },
    {
      title: 'Review',
      content: 'Review and submit',
    },
  ];

  const [form1] = Form.useForm();
  const [form2] = Form.useForm();
  const [form3] = Form.useForm();

  const nextStep = () => {
    if (currentStep === 0) {
      form1.validateFields().then(() => {
        setCurrentStep(currentStep + 1);
      }).catch(() => {
        message.error('Please fill in all required fields');
      });
    } else if (currentStep === 1) {
      form2.validateFields().then(() => {
        setCurrentStep(currentStep + 1);
      }).catch(() => {
        message.error('Please fill in all required fields');
      });
    } else if (currentStep === 2) {
      form3.validateFields().then(() => {
        setCurrentStep(currentStep + 1);
      }).catch(() => {
        message.error('Please fill in all required fields');
      });
    }
  };

  const prevStep = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      // Get values from all forms
      const form1Values = form1.getFieldsValue();
      const form2Values = form2.getFieldsValue();
      const form3Values = form3.getFieldsValue();

      // Prepare student data with proper date formatting
      const studentData = {
        name: form1Values.name || '',
        fatherName: form1Values.fatherName || '',
        age: form1Values.age || 0,
        dateOfBirth: form1Values.dateOfBirth ? dayjs(form1Values.dateOfBirth).format('YYYY-MM-DD') : null,
        courseName: form2Values.courseName || '',
        timing: form2Values.timing || '',
        email: form3Values.email || '',
        phone: form3Values.phone || '',
        address: form3Values.address || '',
        registrationDate: new Date().toISOString(),
        status: 'active'
      };

      // Save student data to Firestore using the service
      const result = await studentService.saveStudent(studentData);

      if (result.success) {
        // Add the generated studentId to the data for the ID card
        const fullStudentData = {
          ...studentData,
          studentId: result.studentId
        };

        // Store the registered student data to show the ID card
        setRegisteredStudent(fullStudentData);
        message.success('Student registered successfully!');

        // If user is logged in, link the student to the user
        const auth = useAuth();
        if (auth.currentUser) {
          try {
            await userStudentService.linkStudentToUser(auth.currentUser.uid, result.studentId);
          } catch (linkError) {
            console.error('Error linking student to user:', linkError);
            // Don't fail the registration if linking fails
          }
        }

        // Generate and save PDF after a short delay to ensure the ID card is rendered
        setTimeout(() => {
          generateAndSavePDF(fullStudentData);
        }, 1000);

        // Reset forms after a delay
        setTimeout(() => {
          form1.resetFields();
          form2.resetFields();
          form3.resetFields();
          setCurrentStep(0);
        }, 10000);
      } else {
        message.error(result.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration error:', error);
      message.error('Registration failed: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const generateAndSavePDF = async (studentData) => {
    try {
      // Wait for the ID card to render
      setTimeout(async () => {
        const element = idCardRef.current;
        if (element) {
          const canvas = await html2canvas(element);
          const imgData = canvas.toDataURL('image/png');
          const pdf = new jsPDF('p', 'mm', 'a4');
          const imgWidth = 210; // A4 width in mm
          const pageHeight = 297; // A4 height in mm
          const imgHeight = (canvas.height * imgWidth) / canvas.width;
          let heightLeft = imgHeight;
          let position = 0;

          pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
          heightLeft -= pageHeight;

          if (heightLeft >= 0) {
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, position - pageHeight, imgWidth, imgHeight);
          }

          // Save the PDF with the student ID
          pdf.save(`Student-ID-${studentData.studentId}.pdf`);

          message.success('ID Card PDF downloaded successfully!');
        }
      }, 500);
    } catch (error) {
      console.error('Error generating PDF:', error);
      message.error('Failed to generate PDF: ' + error.message);
    }
  };

  const handleReset = () => {
    form1.resetFields();
    form2.resetFields();
    form3.resetFields();
    setCurrentStep(0);
    setRegisteredStudent(null);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <Form form={form1} layout="vertical" initialValues={formData}>
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="name"
                  label="Full Name"
                  rules={[{ required: true, message: 'Please enter your full name' }]}
                >
                  <Input prefix={<UserOutlined />} placeholder="Enter your full name" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="fatherName"
                  label="Father's Name"
                  rules={[{ required: true, message: "Please enter father's name" }]}
                >
                  <Input placeholder="Enter father's name" />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="age"
                  label="Age"
                  rules={[{ required: true, message: 'Please enter your age' }]}
                >
                  <InputNumber
                    min={1}
                    max={100}
                    placeholder="Enter your age"
                    style={{ width: '100%' }}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="dateOfBirth"
                  label="Date of Birth"
                >
                  <DatePicker
                    placeholder="Select date of birth"
                    style={{ width: '100%' }}
                    format="YYYY-MM-DD"
                  />
                </Form.Item>
              </Col>
            </Row>
          </Form>
        );
      case 1:
        return (
          <Form form={form2} layout="vertical" initialValues={formData}>
            <Row gutter={16}>
              <Col span={24}>
                <Form.Item
                  name="courseName"
                  label="Course Name"
                  rules={[{ required: true, message: 'Please select a course' }]}
                >
                  <Select placeholder="Select your course">
                    <Option value="Web Development">Web Development</Option>
                    <Option value="Mobile Development">Mobile Development</Option>
                    <Option value="Data Science">Data Science</Option>
                    <Option value="Machine Learning">Machine Learning</Option>
                    <Option value="Cyber Security">Cyber Security</Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={16}>
              <Col span={24}>
                <Form.Item
                  name="timing"
                  label="Preferred Timing"
                  rules={[{ required: true, message: 'Please select timing' }]}
                >
                  <Select placeholder="Select preferred timing">
                    <Option value="Morning">Morning (9:00 AM - 12:00 PM)</Option>
                    <Option value="Afternoon">Afternoon (1:00 PM - 4:00 PM)</Option>
                    <Option value="Evening">Evening (5:00 PM - 8:00 PM)</Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>
          </Form>
        );
      case 2:
        return (
          <Form form={form3} layout="vertical" initialValues={formData}>
            <Row gutter={16}>
              <Col span={24}>
                <Form.Item
                  name="email"
                  label="Email"
                  rules={[
                    { required: true, message: 'Please enter your email' },
                    { type: 'email', message: 'Please enter a valid email' }
                  ]}
                >
                  <Input prefix={<MailOutlined />} placeholder="Enter your email" />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={16}>
              <Col span={24}>
                <Form.Item
                  name="phone"
                  label="Phone Number"
                  rules={[
                    { required: true, message: 'Please enter your phone number' },
                    { pattern: /^\d{10}$/, message: 'Please enter a valid 10-digit phone number' }
                  ]}
                >
                  <Input prefix={<PhoneOutlined />} placeholder="Enter your phone number" />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={16}>
              <Col span={24}>
                <Form.Item
                  name="address"
                  label="Address"
                >
                  <Input.TextArea
                    rows={4}
                    prefix={<HomeOutlined />}
                    placeholder="Enter your address"
                  />
                </Form.Item>
              </Col>
            </Row>
          </Form>
        );
      case 3:
        // Combine form data for ID card preview
        const previewData = {
          studentId: 'PREVIEW-ID', // Will be replaced with actual ID on submission
          name: form1.getFieldValue('name') || 'John Doe',
          fatherName: form1.getFieldValue('fatherName') || 'Jane Doe',
          age: form1.getFieldValue('age') || 'N/A',
          dateOfBirth: form1.getFieldValue('dateOfBirth') ? dayjs(form1.getFieldValue('dateOfBirth')).format('YYYY-MM-DD') : null,
          courseName: form2.getFieldValue('courseName') || 'Web Development',
          timing: form2.getFieldValue('timing') || 'Morning',
          email: form3.getFieldValue('email') || 'example@email.com',
          phone: form3.getFieldValue('phone') || '1234567890',
          address: form3.getFieldValue('address') || 'Sample Address',
          registrationDate: new Date().toISOString(),
          status: 'active'
        };
        return (
          <div className="review-section">
            <Title level={4}>Review Your Information</Title>
            <Divider />
            <Row gutter={16}>
              <Col span={12}>
                <Text strong>Name: </Text>
                <Text>{previewData.name}</Text>
              </Col>
              <Col span={12}>
                <Text strong>Father's Name: </Text>
                <Text>{previewData.fatherName}</Text>
              </Col>
            </Row>
            <Row gutter={16}>
              <Col span={12}>
                <Text strong>Age: </Text>
                <Text>{previewData.age}</Text>
              </Col>
              <Col span={12}>
                <Text strong>Date of Birth: </Text>
                <Text>{previewData.dateOfBirth || 'N/A'}</Text>
              </Col>
            </Row>
            <Row gutter={16}>
              <Col span={12}>
                <Text strong>Course: </Text>
                <Text>{previewData.courseName}</Text>
              </Col>
              <Col span={12}>
                <Text strong>Timing: </Text>
                <Text>{previewData.timing}</Text>
              </Col>
            </Row>
            <Row gutter={16}>
              <Col span={24}>
                <Text strong>Email: </Text>
                <Text>{previewData.email}</Text>
              </Col>
            </Row>
            <Row gutter={16}>
              <Col span={24}>
                <Text strong>Phone: </Text>
                <Text>{previewData.phone}</Text>
              </Col>
            </Row>
            <Row gutter={16}>
              <Col span={24}>
                <Text strong>Address: </Text>
                <Text>{previewData.address}</Text>
              </Col>
            </Row>
            <Divider />
            <Title level={4}>ID Card Preview</Title>
            <div ref={idCardRef}>
              <StudentIdCard studentData={previewData} />
            </div>
          </div>
        );
      default:
        return 'Unknown step';
    }
  };

  return (
    <div className="student-registration-ant">
      <Card className="registration-card">
        <Title level={2} className="registration-title">Student Registration</Title>

        <Steps current={currentStep} items={steps.map(step => ({ title: step.title }))} />

        <div className="steps-content">
          {renderStepContent()}
        </div>

        <div className="steps-action">
          <Space>
            {currentStep > 0 && (
              <Button onClick={prevStep}>
                Previous
              </Button>
            )}

            {currentStep < steps.length - 1 && (
              <Button type="primary" onClick={nextStep}>
                Next
              </Button>
            )}

            {currentStep === steps.length - 1 && !registeredStudent && (
              <Button type="primary" loading={loading} onClick={handleSubmit}>
                Submit Registration
              </Button>
            )}

            {currentStep === steps.length - 1 && registeredStudent && (
              <Button onClick={handleReset}>
                Register Another Student
              </Button>
            )}
          </Space>
        </div>
      </Card>

      {registeredStudent && (
        <div className="id-card-section">
          <Divider orientation="left">Your Student ID Card</Divider>
          <div ref={idCardRef}>
            <StudentIdCard studentData={registeredStudent} />
          </div>
          <div className="registration-actions">
            <Text className="success-message">
              Congratulations! You're enrolled in the {registeredStudent.courseName} course.
            </Text>
            <Button type="primary" onClick={() => window.location.href = '/course-details'}>
              View Course Details
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentRegistrationAnt;