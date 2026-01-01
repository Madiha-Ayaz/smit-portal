import React, { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Alert
} from '@mui/material';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { db } from './firebase-config.js'; // Adjust path as needed
import { addDocument } from './firebase-firestore.js'; // Adjust path as needed
import { generateStudentId } from './utils/studentIdGenerator.js';
import StudentIdCard from './StudentIdCard.js';

const StudentRegistrationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    fatherName: '',
    age: '',
    courseName: '',
    timing: '',
    email: '',
    phone: '',
    address: ''
  });

  const [dateOfBirth, setDateOfBirth] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name || !formData.fatherName || !formData.age || !formData.courseName || !formData.timing) {
      setError('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      // Generate unique student ID
      const studentId = generateStudentId();

      // Prepare student data
      const studentData = {
        studentId,
        name: formData.name,
        fatherName: formData.fatherName,
        age: parseInt(formData.age),
        courseName: formData.courseName,
        timing: formData.timing,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        dateOfBirth: dateOfBirth ? dateOfBirth.toISOString() : null,
        registrationDate: new Date().toISOString(),
        status: 'active'
      };

      // Add student data to Firestore
      await addDocument('students', studentData);

      // Reset form
      setFormData({
        name: '',
        fatherName: '',
        age: '',
        courseName: '',
        timing: '',
        email: '',
        phone: '',
        address: ''
      });
      setDateOfBirth(null);
      setSuccess(true);

      // Hide success message after 3 seconds
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError('Error submitting form: ' + err.message);
      console.error('Error adding student:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" component="h1" align="center" gutterBottom>
          Student Registration Form
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            Student registered successfully!
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Student Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Father's Name"
                name="fatherName"
                value={formData.fatherName}
                onChange={handleChange}
                required
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Age"
                name="age"
                type="number"
                value={formData.age}
                onChange={handleChange}
                required
                variant="outlined"
                inputProps={{ min: 1, max: 100 }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label="Date of Birth"
                  value={dateOfBirth}
                  onChange={(newValue) => setDateOfBirth(newValue)}
                  renderInput={(params) => <TextField {...params} fullWidth />}
                />
              </LocalizationProvider>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Course Name"
                name="courseName"
                value={formData.courseName}
                onChange={handleChange}
                required
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth variant="outlined" required>
                <InputLabel>Timing</InputLabel>
                <Select
                  name="timing"
                  value={formData.timing}
                  onChange={handleChange}
                  label="Timing"
                >
                  <MenuItem value="Morning">Morning (9:00 AM - 12:00 PM)</MenuItem>
                  <MenuItem value="Afternoon">Afternoon (1:00 PM - 4:00 PM)</MenuItem>
                  <MenuItem value="Evening">Evening (5:00 PM - 8:00 PM)</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Phone Number"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                variant="outlined"
                multiline
                rows={3}
              />
            </Grid>
          </Grid>

          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={isSubmitting}
              sx={{
                backgroundColor: '#1976d2',
                '&:hover': {
                  backgroundColor: '#1565c0',
                },
                '&:disabled': {
                  backgroundColor: '#bbdefb',
                }
              }}
            >
              {isSubmitting ? 'Registering...' : 'Register Student'}
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
};

export default StudentRegistrationForm;