import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import './App.css';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import { fetchCourses } from './services/api';

// This is the main component that holds everything together
// I'm using it to show how React hooks work and demonstrate async patterns
function App() {
  // Setting up all the state I need for this app
  const [students, setStudents] = useState([]); // List of all students
  const [courses, setCourses] = useState([]); // Available courses from API
  const [editingStudent, setEditingStudent] = useState(null); // Which student we're editing
  const [loading, setLoading] = useState(true); // Show loading spinner
  const [error, setError] = useState(null); // Any errors that happen
  const didFetchRef = useRef(false); // Prevent double fetch in React 18 StrictMode (dev)

  // This is where I demonstrate the JavaScript event loop
  // It's a bit tricky to understand at first, but super important!
  useEffect(() => {
    if (didFetchRef.current) {
      return;
    }
    didFetchRef.current = true;
    const loadInitialData = async () => {
      console.log('1. Synchronous code starts');
      
      // This setTimeout shows how the event loop works
      // Even with 0 delay, it goes to the task queue
      setTimeout(() => {
        console.log('4. setTimeout callback executed (from task queue)');
      }, 0);

      console.log('2. About to make async API call');
      
      try {
        // Here's the async/await magic - this pauses here
        // and waits for the API call to finish
        const coursesData = await fetchCourses();
        console.log('3. API call completed, courses loaded');
        
        setCourses(coursesData);
        setLoading(false);
      } catch (err) {
        console.log('5. Error occurred during API call');
        setError('Failed to load courses');
        setLoading(false);
      }
      
      console.log('6. Synchronous code after async operations');
    };

    loadInitialData();
  }, []);

  // This useMemo prevents unnecessary recalculations
  // Only runs when students array changes - pretty neat!
  const studentStats = useMemo(() => {
    console.log('Computing student statistics...');
    return {
      total: students.length,
      byCourse: students.reduce((acc, student) => {
        acc[student.course] = (acc[student.course] || 0) + 1;
        return acc;
      }, {})
    };
  }, [students]);

  // useCallback keeps the function reference stable
  // This prevents child components from re-rendering unnecessarily
  const handleAddStudent = useCallback((studentData) => {
    const newStudent = {
      ...studentData,
      id: Date.now(), // Just using timestamp for ID - simple but works
      profileImage: studentData.profileImage || 'https://via.placeholder.com/150'
    };
    
    setStudents(prevStudents => [...prevStudents, newStudent]);
    setEditingStudent(null);
  }, []);

  const handleEditStudent = useCallback((studentData) => {
    // Update the specific student in the array
    setStudents(prevStudents =>
      prevStudents.map(student =>
        student.id === editingStudent.id
          ? { ...student, ...studentData }
          : student
      )
    );
    setEditingStudent(null);
  }, [editingStudent]);

  const handleDeleteStudent = useCallback((studentId) => {
    // Remove student from the array
    setStudents(prevStudents =>
      prevStudents.filter(student => student.id !== studentId)
    );
  }, []);

  const handleStartEdit = useCallback((student) => {
    setEditingStudent(student);
  }, []);

  const handleCancelEdit = useCallback(() => {
    setEditingStudent(null);
  }, []);

  if (loading) {
    return (
      <div className="app">
        <div className="loading">
          <h2>Loading courses...</h2>
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="error">
          <h2>Error: {error}</h2>
          <button onClick={() => window.location.reload()}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Student Management Dashboard</h1>
        <div className="stats">
          <span>Total Students: {studentStats.total}</span>
        </div>
      </header>

      <main className="app-main">
        <StudentForm
          courses={courses}
          editingStudent={editingStudent}
          onAddStudent={handleAddStudent}
          onEditStudent={handleEditStudent}
          onCancelEdit={handleCancelEdit}
        />

        <StudentList
          students={students}
          onEditStudent={handleStartEdit}
          onDeleteStudent={handleDeleteStudent}
        />
      </main>
    </div>
  );
}

export default App;
