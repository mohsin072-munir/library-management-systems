import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const [formData, setFormData] = useState({
    title: '', author: '', isbn: '', category: 'Fiction',
    publicationYear: '', publisher: '', totalCopies: 1,
    availableCopies: 1, description: ''
  });
  const [loading, setLoading] = useState(false);
  
  useEffect(() => {
    fetchBook();
  }, []);
  
  const fetchBook = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/books/${id}`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setFormData(response.data);
    } catch (error) {
      toast.error('Failed to fetch book');
      navigate('/books');
    }
  };
  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.put(`http://localhost:5000/api/books/${id}`, formData, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      toast.success('Book updated successfully!');
      navigate('/books');
    } catch (error) {
      toast.error('Failed to update book');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="form-page-container">
      <div className="form-page-card">
        <h2>Edit Book</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group"><label>Title</label><input name="title" value={formData.title} onChange={handleChange} required /></div>
            <div className="form-group"><label>Author</label><input name="author" value={formData.author} onChange={handleChange} required /></div>
          </div>
          <div className="form-row">
            <div className="form-group"><label>ISBN</label><input name="isbn" value={formData.isbn} onChange={handleChange} required /></div>
            <div className="form-group"><label>Category</label><select name="category" value={formData.category} onChange={handleChange}><option>Fiction</option><option>Non-Fiction</option><option>Science</option><option>Technology</option></select></div>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-primary" disabled={loading}>{loading ? 'Updating...' : 'Update Book'}</button>
            <button type="button" onClick={() => navigate('/books')} className="btn-secondary">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditBook;