import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user'));
  
  useEffect(() => {
    fetchBook();
  }, []);
  
  const fetchBook = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/books/${id}`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setBook(response.data);
    } catch (error) {
      toast.error('Book not found');
      navigate('/books');
    } finally {
      setLoading(false);
    }
  };
  
  const handleDelete = async () => {
    if (window.confirm('Delete this book permanently?')) {
      try {
        await axios.delete(`http://localhost:5000/api/books/${id}`, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        toast.success('Book deleted');
        navigate('/books');
      } catch (error) {
        toast.error('Delete failed');
      }
    }
  };
  
  if (loading) return <div className="loader">Loading...</div>;
  if (!book) return null;
  
  return (
    <div className="book-details-container">
      <div className="book-details-card">
        <div className="book-details-header">
          <div className="book-details-icon">📚</div>
          <h1>{book.title}</h1>
          <p className="book-author-detail">by {book.author}</p>
        </div>
        
        <div className="book-info-grid">
          <div className="info-item"><strong>ISBN:</strong> <span>{book.isbn}</span></div>
          <div className="info-item"><strong>Category:</strong> <span>{book.category}</span></div>
          <div className="info-item"><strong>Publisher:</strong> <span>{book.publisher}</span></div>
          <div className="info-item"><strong>Year:</strong> <span>{book.publicationYear}</span></div>
          <div className="info-item"><strong>Total Copies:</strong> <span>{book.totalCopies}</span></div>
          <div className="info-item"><strong>Available:</strong> <span>{book.availableCopies}</span></div>
        </div>
        
        <div className="book-description">
          <h3>Description</h3>
          <p>{book.description}</p>
        </div>
        
        <div className="book-details-actions">
          <Link to={`/edit-book/${book._id}`} className="btn-edit">Edit Book</Link>
          <button onClick={handleDelete} className="btn-delete">Delete Book</button>
          <Link to="/books" className="btn-secondary">Back to Books</Link>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;