import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const AddBook = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const [formData, setFormData] = useState({
    title: '', author: '', isbn: '', category: 'Fiction',
    publicationYear: '', publisher: '', totalCopies: 1,
    availableCopies: 1, description: ''
  });
  const [loading, setLoading] = useState(false);
  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/books', formData, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      toast.success('Book added successfully!');
      navigate('/books');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add book');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="form-page-container">
      <div className="form-page-card">
        <h2>Add New Book</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Book Title *</label>
              <input name="title" onChange={handleChange} required placeholder="Enter book title" />
            </div>
            <div className="form-group">
              <label>Author *</label>
              <input name="author" onChange={handleChange} required placeholder="Enter author name" />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>ISBN *</label>
              <input name="isbn" onChange={handleChange} required placeholder="Enter ISBN number" />
            </div>
            <div className="form-group">
              <label>Category *</label>
              <select name="category" onChange={handleChange}>
                <option>Fiction</option><option>Non-Fiction</option>
                <option>Science</option><option>Technology</option>
                <option>History</option><option>Biography</option>
              </select>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Publication Year *</label>
              <input name="publicationYear" type="number" onChange={handleChange} required placeholder="YYYY" />
            </div>
            <div className="form-group">
              <label>Publisher *</label>
              <input name="publisher" onChange={handleChange} required placeholder="Publisher name" />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Total Copies *</label>
              <input name="totalCopies" type="number" onChange={handleChange} required min="1" />
            </div>
            <div className="form-group">
              <label>Available Copies *</label>
              <input name="availableCopies" type="number" onChange={handleChange} required min="0" />
            </div>
          </div>
          
          <div className="form-group">
            <label>Description *</label>
            <textarea name="description" rows="4" onChange={handleChange} required placeholder="Enter book description"></textarea>
          </div>
          
          <div className="form-actions">
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Adding Book...' : 'Add Book'}
            </button>
            <button type="button" onClick={() => navigate('/books')} className="btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBook;