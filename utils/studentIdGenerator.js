// utils/studentIdGenerator.js
export const generateStudentId = () => {
  // Get current timestamp
  const timestamp = Date.now().toString();

  // Generate a random number to add uniqueness
  const randomNum = Math.floor(Math.random() * 10000)
    .toString()
    .padStart(4, '0');

  // Combine timestamp and random number to create unique ID
  // Format: STU + YYYYMMDD + random4digits
  const date = new Date();
  const year = date.getFullYear().toString();
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');

  return `STU${year}${month}${day}${randomNum}`;
};

// Alternative ID generation with course prefix
export const generateStudentIdWithCourse = (courseName) => {
  const timestamp = Date.now().toString();
  const randomNum = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, '0');

  // Create course code from course name (first 3 letters, uppercase)
  const courseCode = courseName.substring(0, 3).toUpperCase();

  return `${courseCode}${timestamp.substring(timestamp.length - 6)}${randomNum}`;
};

// Simple sequential ID generator (would require checking against existing IDs in a real app)
export const generateSequentialStudentId = (counter) => {
  const date = new Date();
  const year = date.getFullYear().toString().substring(2);
  const month = (date.getMonth() + 1).toString().padStart(2, '0');

  return `STU${year}${month}${counter.toString().padStart(4, '0')}`;
};