# Student Attendance System

A comprehensive student attendance management system built with React and Vite. This application allows teachers to manage students, courses, enrollments, attendance records, and generate ID cards.

## Features

- **Authentication**: Secure login and registration system with Google authentication
- **Student Management**: Add, view, and manage student information
- **Course Management**: Create and manage courses
- **Enrollment System**: Enroll students in courses
- **Attendance Tracking**: Mark and view attendance records
- **ID Card Generation**: Generate and download student ID cards

## Installation

1. Make sure you have Node.js installed on your system
2. Clone this repository
3. Navigate to the project directory
4. Install dependencies:
   ```bash
   npm install
   ```
5. Ensure Google Authentication is enabled in your Firebase project (see [Firebase Setup](FIREBASE_SETUP.md) for instructions)
6. Start the development server:
   ```bash
   npm run dev
   ```
7. Open your browser and go to `http://localhost:5173`

## Usage

1. Use the login page with Google authentication
2. After logging in, you'll be redirected to the dashboard
3. Use the sidebar to navigate between different sections:
   - Students: View and manage student information
   - Courses: View and manage courses
   - Enrollments: Enroll students in courses
   - Attendance: View attendance records
   - Mark Attendance: Mark attendance for students
   - ID Cards: View and generate student ID cards

## Technologies Used

- React 19.2.0
- Vite 7.2.4
- React Router DOM
- Firebase (Authentication with Google)
- HTML2Canvas (for ID card generation)
- jsPDF (for PDF generation)
- CSS for styling

## Firebase Setup

This application uses Firebase for authentication. Follow the instructions in [FIREBASE_SETUP.md](FIREBASE_SETUP.md) to configure Firebase and enable Google authentication.

## Folder Structure

```
src/
├── app/                    # Application routes and pages
│   ├── auth/              # Authentication pages (login, register)
│   ├── dashboard/         # Dashboard layout and pages
│   │   ├── students/      # Student management
│   │   ├── courses/       # Course management
│   │   ├── enrollments/   # Enrollment management
│   │   ├── attendance/    # Attendance tracking
│   │   └── id-card/       # ID card generation
├── components/            # Reusable UI components
├── styles/                # CSS styles
├── lib/                   # Utility functions (Firebase configuration)
└── types/                 # TypeScript type definitions
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
