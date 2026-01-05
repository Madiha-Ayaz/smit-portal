import React, { useState, useEffect } from 'react';
import { Table, Card, Typography, Button, Space, Tag, Input, message } from 'antd';
import { SearchOutlined, UserOutlined } from '@ant-design/icons';
import { getDocuments } from '../lib/firestore-utils';
import { useAuth } from '../contexts/AuthContext';
import '../styles/StudentList.css';

const { Title, Text } = Typography;
const { Search } = Input;

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [filteredStudents, setFilteredStudents] = useState([]);

  const { currentUser } = useAuth();

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    // Filter students based on search text
    if (searchText) {
      const filtered = students.filter(student =>
        student.name.toLowerCase().includes(searchText.toLowerCase()) ||
        student.studentId.toLowerCase().includes(searchText.toLowerCase()) ||
        student.email.toLowerCase().includes(searchText.toLowerCase()) ||
        student.courseName.toLowerCase().includes(searchText.toLowerCase())
      );
      setFilteredStudents(filtered);
    } else {
      setFilteredStudents(students);
    }
  }, [searchText, students]);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const studentData = await getDocuments('students');
      setStudents(studentData);
      setFilteredStudents(studentData);
    } catch (error) {
      message.error('Failed to fetch students: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      title: 'Student ID',
      dataIndex: 'studentId',
      key: 'studentId',
      sorter: (a, b) => a.studentId.localeCompare(b.studentId),
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: "Father's Name",
      dataIndex: 'fatherName',
      key: 'fatherName',
    },
    {
      title: 'Age',
      dataIndex: 'age',
      key: 'age',
      sorter: (a, b) => a.age - b.age,
    },
    {
      title: 'Course',
      dataIndex: 'courseName',
      key: 'courseName',
      render: (courseName) => (
        <Tag color="blue">{courseName}</Tag>
      ),
      filters: [
        { text: 'Web Development', value: 'Web Development' },
        { text: 'Mobile Development', value: 'Mobile Development' },
        { text: 'Data Science', value: 'Data Science' },
        { text: 'Machine Learning', value: 'Machine Learning' },
        { text: 'Cyber Security', value: 'Cyber Security' },
      ],
      onFilter: (value, record) => record.courseName.includes(value),
    },
    {
      title: 'Timing',
      dataIndex: 'timing',
      key: 'timing',
      render: (timing) => (
        <Tag color="green">{timing}</Tag>
      ),
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Phone',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={status === 'active' ? 'green' : 'red'}>
          {status}
        </Tag>
      ),
    },
    {
      title: 'Registration Date',
      dataIndex: 'registrationDate',
      key: 'registrationDate',
      render: (date) => new Date(date).toLocaleDateString(),
      sorter: (a, b) => new Date(a.registrationDate) - new Date(b.registrationDate),
    },
  ];

  return (
    <div className="student-list">
      <Card className="student-list-card">
        <div className="list-header">
          <Title level={2} className="list-title">
            <UserOutlined /> Student Management
          </Title>
          <Text type="secondary">
            {filteredStudents.length} students registered
          </Text>
        </div>

        <div className="list-controls">
          <Search
            placeholder="Search students..."
            allowClear
            enterButton="Search"
            size="large"
            onSearch={(value) => setSearchText(value)}
            style={{ width: 300 }}
          />
        </div>

        <Table
          columns={columns}
          dataSource={filteredStudents}
          rowKey="studentId"
          loading={loading}
          pagination={{
            defaultPageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`,
          }}
          scroll={{ x: 'max-content' }}
        />
      </Card>
    </div>
  );
};

export default StudentList;