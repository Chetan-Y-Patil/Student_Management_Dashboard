// This file handles all the API calls and validation
// I'm using mock data here since we don't have a real API

// Just some fake course data to work with
const MOCK_COURSES = [
  { id: 1, name: "HTML Basics" },
  { id: 2, name: "CSS Mastery" },
  { id: 3, name: "JavaScript Pro" },
  { id: 4, name: "React In Depth" },
  { id: 5, name: "Node.js Fundamentals" },
  { id: 6, name: "Database Design" }
];

// This function pretends to fetch courses from an API
// I'm using async/await to show how it works
export const fetchCourses = async () => {
  try {
    console.log('API: Starting to fetch courses...');
    
    // Adding a fake delay to make it feel like a real API call
    // This setTimeout gets added to the task queue
    await new Promise((resolve) => {
      setTimeout(() => {
        console.log('API: Network delay completed');
        resolve();
      }, 1000); // Wait 1 second
    });

    // Sometimes APIs fail, so I'm simulating that too
    if (Math.random() < 0.1) {
      throw new Error('Network error: Failed to fetch courses');
    }

    console.log('API: Successfully fetched courses');
    return MOCK_COURSES;
    
  } catch (error) {
    console.error('API Error:', error.message);
    throw error;
  }
};

// Check if email looks valid using regex
// This is a basic check - real apps would be more thorough
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Make sure all the required fields are filled out properly
export const validateStudentData = (studentData) => {
  const errors = {};
  
  if (!studentData.name || studentData.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters long';
  }
  
  if (!studentData.email || !validateEmail(studentData.email)) {
    errors.email = 'Please enter a valid email address';
  }
  
  if (!studentData.course) {
    errors.course = 'Please select a course';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};
