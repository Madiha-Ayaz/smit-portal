import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  Divider
} from '@mui/material';

const StudentIdCard = ({ studentData }) => {
  if (!studentData) {
    return (
      <Box sx={{ p: 2, textAlign: 'center' }}>
        <Typography variant="h6" color="textSecondary">
          No student data available
        </Typography>
      </Box>
    );
  }

  const {
    studentId,
    name,
    fatherName,
    age,
    courseName,
    timing,
    email,
    phone,
    address,
    dateOfBirth,
    registrationDate
  } = studentData;

  return (
    <Card
      variant="outlined"
      sx={{
        maxWidth: 400,
        mx: 'auto',
        mt: 4,
        boxShadow: 3,
        border: '2px solid #1976d2',
        borderRadius: 2
      }}
    >
      <CardContent>
        <Box sx={{ textAlign: 'center', mb: 2 }}>
          <Typography
            variant="h5"
            component="div"
            sx={{
              fontWeight: 'bold',
              color: '#1976d2',
              borderBottom: '2px solid #1976d2',
              pb: 1
            }}
          >
            STUDENT ID CARD
          </Typography>
        </Box>

        <Grid container spacing={2}>
          <Grid item xs={12}>
            <Typography variant="subtitle2" color="textSecondary" gutterBottom>
              Student ID:
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
              {studentId || 'N/A'}
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <Typography variant="subtitle2" color="textSecondary" gutterBottom>
              Name:
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
              {name || 'N/A'}
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <Typography variant="subtitle2" color="textSecondary" gutterBottom>
              Father's Name:
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
              {fatherName || 'N/A'}
            </Typography>
          </Grid>

          <Grid item xs={6}>
            <Typography variant="subtitle2" color="textSecondary" gutterBottom>
              Age:
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
              {age || 'N/A'}
            </Typography>
          </Grid>

          <Grid item xs={6}>
            <Typography variant="subtitle2" color="textSecondary" gutterBottom>
              DOB:
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
              {dateOfBirth ? new Date(dateOfBirth).toLocaleDateString() : 'N/A'}
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <Typography variant="subtitle2" color="textSecondary" gutterBottom>
              Course:
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
              {courseName || 'N/A'}
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <Typography variant="subtitle2" color="textSecondary" gutterBottom>
              Timing:
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
              {timing || 'N/A'}
            </Typography>
          </Grid>

          {email && (
            <Grid item xs={12}>
              <Typography variant="subtitle2" color="textSecondary" gutterBottom>
                Email:
              </Typography>
              <Typography variant="body2">
                {email}
              </Typography>
            </Grid>
          )}

          {phone && (
            <Grid item xs={12}>
              <Typography variant="subtitle2" color="textSecondary" gutterBottom>
                Phone:
              </Typography>
              <Typography variant="body2">
                {phone}
              </Typography>
            </Grid>
          )}

          {address && (
            <Grid item xs={12}>
              <Typography variant="subtitle2" color="textSecondary" gutterBottom>
                Address:
              </Typography>
              <Typography variant="body2">
                {address}
              </Typography>
            </Grid>
          )}

          {registrationDate && (
            <Grid item xs={12}>
              <Divider sx={{ my: 1 }} />
              <Typography variant="subtitle2" color="textSecondary" gutterBottom>
                Registration Date:
              </Typography>
              <Typography variant="body2">
                {new Date(registrationDate).toLocaleDateString()}
              </Typography>
            </Grid>
          )}
        </Grid>
      </CardContent>
    </Card>
  );
};

export default StudentIdCard;