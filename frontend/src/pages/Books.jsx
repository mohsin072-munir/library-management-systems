import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const Books = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const user = JSON.parse(localStorage.getItem('user'));
  
  useEffect(() => {
    fetchBooks();
  }, []);
  
  const fetchBooks = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:5000/api/books', {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setBooks(response.data.books || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await axios.delete(`http://localhost:5000/api/books/${id}`, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        toast.success('Book deleted successfully');
        fetchBooks();
      } catch (error) {
        toast.error('Failed to delete book');
      }
    }
  };
  
  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title?.toLowerCase().includes(search.toLowerCase()) ||
                          book.author?.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'All' || book.category === category;
    return matchesSearch && matchesCategory;
  });
  
  const categories = ['All', 'Fiction', 'Non-Fiction', 'Science', 'Technology', 'History', 'Biography'];
  
  if (loading) return <div className="loader">Loading books...</div>;
  
  return (
    <div className="books-container">
      <div className="books-header">
        <h1>Library Books Collection</h1>
        <Link to="/add-book" className="btn-primary">+ Add New Book</Link>
      </div>
      
      <div className="filters-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by title or author..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="category-filter">
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="books-grid">
        {filteredBooks.map(book => (
          <div key={book._id} className="book-card">
            <div className="book-cover">
              <div className="book-icon">📚</div>
            </div>
            <div className="book-details">
              <h3>{book.title}</h3>
              <p className="book-author">by {book.author}</p>
              <p className="book-category">{book.category}</p>
              <p className="book-copies">Available: {book.availableCopies}/{book.totalCopies}</p>
              <div className="book-actions">
                <Link to={`/books/${book._id}`} className="btn-view">View</Link>
                <Link to={`/edit-book/${book._id}`} className="btn-edit">Edit</Link>
                <button onClick={() => handleDelete(book._id)} className="btn-delete">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredBooks.length === 0 && (
        <div style={{ textAlign: 'center', color: 'white', padding: '3rem' }}>
          No books found. Add your first book!
        </div>
      )}
    </div>
  );
};

export default Books;