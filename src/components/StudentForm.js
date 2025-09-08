import React, { useState, useEffect } from 'react';
import './StudentForm.css';
import { validateStudentData } from '../services/api';

// This component handles the form for adding/editing students
// It shows how to work with forms in React and validate user input
const StudentForm = ({ 
  courses, 
  editingStudent, 
  onAddStudent, 
  onEditStudent, 
  onCancelEdit 
}) => {
  // All the form data lives here
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    course: '',
    profileImage: ''
  });
  
  const [errors, setErrors] = useState({}); // Any validation errors
  const [isSubmitting, setIsSubmitting] = useState(false); // Show loading state

  // When we're editing a student, fill the form with their data
  // When we're not editing, clear everything out
  useEffect(() => {
    if (editingStudent) {
      setFormData({
        name: editingStudent.name || '',
        email: editingStudent.email || '',
        course: editingStudent.course || '',
        profileImage: editingStudent.profileImage || ''
      });
      setErrors({});
    } else {
      // Clear the form when not editing
      setFormData({
        name: '',
        email: '',
        course: '',
        profileImage: ''
      });
      setErrors({});
    }
  }, [editingStudent]);

  // This runs every time someone types in a form field
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));

    // If there was an error on this field, clear it when they start typing
    if (errors[name]) {
      setErrors(prevErrors => ({
        ...prevErrors,
        [name]: ''
      }));
    }
  };

  // When the form is submitted, validate everything and save
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Check if all the data is valid
    const validation = validateStudentData(formData);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      setIsSubmitting(false);
      return;
    }

    try {
      // Add a small delay to make it feel more realistic
      await new Promise(resolve => setTimeout(resolve, 500));
      
      if (editingStudent) {
        onEditStudent(formData);
      } else {
        onAddStudent(formData);
      }
      
      // Clear the form after saving
      setFormData({
        name: '',
        email: '',
        course: '',
        profileImage: ''
      });
      setErrors({});
      
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Clear everything and go back to add mode
  const handleCancel = () => {
    setFormData({
      name: '',
      email: '',
      course: '',
      profileImage: ''
    });
    setErrors({});
    onCancelEdit();
  };

  return (
    <div className="student-form-container">
      <h2>{editingStudent ? 'Edit Student' : 'Add New Student'}</h2>
      
      <form onSubmit={handleSubmit} className="student-form">
        <div className="form-group">
          <label htmlFor="name">Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className={errors.name ? 'error' : ''}
            placeholder="Enter student name"
            disabled={isSubmitting}
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className={errors.email ? 'error' : ''}
            placeholder="Enter email address"
            disabled={isSubmitting}
          />
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="course">Course *</label>
          <select
            id="course"
            name="course"
            value={formData.course}
            onChange={handleInputChange}
            className={errors.course ? 'error' : ''}
            disabled={isSubmitting}
          >
            <option value="">Select a course</option>
            {courses.map(course => (
              <option key={course.id} value={course.name}>
                {course.name}
              </option>
            ))}
          </select>
          {errors.course && <span className="error-message">{errors.course}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="profileImage">Profile Image URL (Optional)</label>
          <input
            type="url"
            id="profileImage"
            name="profileImage"
            value={formData.profileImage}
            onChange={handleInputChange}
            placeholder="Enter image URL"
            disabled={isSubmitting}
          />
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Saving...' : (editingStudent ? 'Update Student' : 'Add Student')}
          </button>
          
          {editingStudent && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleCancel}
              disabled={isSubmitting}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default StudentForm;
