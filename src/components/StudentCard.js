import React, { useState } from 'react';
import './StudentCard.css';

// This component shows one student's info in a card
// It has edit and delete buttons that appear on hover
const StudentCard = ({ student, onEdit, onDelete }) => {
  const [showActions, setShowActions] = useState(false);

  // When edit button is clicked, tell the parent component
  const handleEdit = (e) => {
    e.stopPropagation(); // Don't trigger the card click
    onEdit(student);
  };

  // Ask for confirmation before deleting
  const handleDelete = (e) => {
    e.stopPropagation();
    
    if (window.confirm(`Are you sure you want to delete ${student.name}?`)) {
      onDelete(student.id);
    }
  };

  // Toggle the action buttons when card is clicked
  const handleCardClick = () => {
    setShowActions(!showActions);
  };

  // Show buttons when mouse hovers over the card
  const handleMouseEnter = () => {
    setShowActions(true);
  };

  const handleMouseLeave = () => {
    setShowActions(false);
  };

  return (
    <div 
      className={`student-card ${showActions ? 'active' : ''}`}
      onClick={handleCardClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="student-image">
        <img 
          src={student.profileImage || 'https://via.placeholder.com/150'} 
          alt={`${student.name}'s profile`}
          onError={(e) => {
            // If the image fails to load, use a placeholder
            e.target.src = 'https://via.placeholder.com/150';
          }}
        />
      </div>
      
      <div className="student-info">
        <h3 className="student-name">{student.name}</h3>
        <p className="student-email">{student.email}</p>
        <p className="student-course">
          <span className="course-label">Course:</span>
          <span className="course-name">{student.course}</span>
        </p>
      </div>
      
      <div className={`student-actions ${showActions ? 'visible' : ''}`}>
        <button 
          className="btn-edit"
          onClick={handleEdit}
          title="Edit student"
        >
          ✏️
        </button>
        <button 
          className="btn-delete"
          onClick={handleDelete}
          title="Delete student"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default StudentCard;
