import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [stats, setStats] = useState({ total: 0, available: 0, categories: {} });
  const [recentBooks, setRecentBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user'));
  
  useEffect(() => {
    fetchDashboardData();
  }, []);
  
  const fetchDashboardData = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/books', {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      const books = response.data.books;
      const available = books.filter(book => book.availableCopies > 0).length;
      
      const categoryCount = {};
      books.forEach(book => {
        categoryCount[book.category] = (categoryCount[book.category] || 0) + 1;
      });
      
      setStats({ total: books.length, available, categories: categoryCount });
      setRecentBooks(books.slice(0, 5));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="dashboard-container">
      <div className="welcome-header">
        <h1>Welcome back, {user.name}! 👋</h1>
        <p>Here's what's happening in your library today</p>
      </div>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-info">
            <h3>Total Books</h3>
            <p className="stat-number">{stats.total}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📖</div>
          <div className="stat-info">
            <h3>Available Books</h3>
            <p className="stat-number">{stats.available}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-info">
            <h3>Categories</h3>
            <p className="stat-number">{Object.keys(stats.categories).length}</p>
          </div>
        </div>
      </div>
      
      <div className="recent-books-section">
        <h2>Recently Added Books</h2>
        <div className="recent-books-list">
          {recentBooks.map(book => (
            <div key={book._id} className="recent-book-item">
              <div className="book-info">
                <strong>{book.title}</strong> by {book.author}
              </div>
              <Link to={`/books/${book._id}`} className="view-link">View Details →</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;