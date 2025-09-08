import React from 'react';
import StudentCard from './StudentCard';
import './StudentList.css';

// This component shows all the students in a nice grid
// It handles the case when there are no students too
const StudentList = ({ students, onEditStudent, onDeleteStudent }) => {
  // If there are no students, show a nice message
  if (students.length === 0) {
    return (
      <div className="student-list">
        <h2>Students</h2>
        <div className="empty-state">
          <p>No students found. Add your first student above!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="student-list">
      <h2>Students ({students.length})</h2>
      
      <div className="students-grid">
        {students.map(student => (
          <StudentCard
            key={student.id}
            student={student}
            onEdit={onEditStudent}
            onDelete={onDeleteStudent}
          />
        ))}
      </div>
    </div>
  );
};

export default StudentList;
