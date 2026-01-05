/**
 * Generate a unique student ID
 * Format: STU + YYYY + 6-digit number
 * Example: STU2026123456
 */
export const generateStudentId = () => {
  const currentYear = new Date().getFullYear();
  // Generate a random 6-digit number
  const randomNum = Math.floor(100000 + Math.random() * 900000);
  return `STU${currentYear}${randomNum}`;
};

/**
 * Alternative student ID generator with timestamp
 * Format: STU + timestamp (last 8 digits) + random 4 digits
 */
export const generateStudentIdWithTimestamp = () => {
  const timestamp = Date.now().toString();
  const timePart = timestamp.slice(-8); // Get last 8 digits of timestamp
  const randomPart = Math.floor(1000 + Math.random() * 9000); // 4 random digits
  return `STU${timePart}${randomPart}`;
};

/**
 * Validate student ID format
 */
export const validateStudentId = (studentId) => {
  const studentIdRegex = /^STU\d{10}$/; // STU + 10 digits
  return studentIdRegex.test(studentId);
};