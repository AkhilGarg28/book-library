import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

export default function BookSearch() {
  const [query, setQuery] = useState('javascript');
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchBooks = useCallback(async (searchQuery = query) => {
    setLoading(true);
    try {
      const response = await axios.get(`https://openlibrary.org/search.json?q=${searchQuery}`);
      setBooks(response.data.docs);
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  }, [query]);

  useEffect(() => {
    searchBooks('javascript');
  }, [searchBooks]);

  const handleSubmit = (e) => {
    e.preventDefault();
    searchBooks();
  };

  return (
    <div className="container mt-4">
      <h2>Search Books</h2>
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="input-group">
          <input
            type="text"
            className="form-control"
            placeholder="Enter book title, author, or keyword"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
      </form>
      {loading && <div className="text-center">Loading...</div>}
      <div className="row">
        {books.map((book, index) => (
          <div key={index} className="col-md-4 mb-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">{book.title}</h5>
                <p className="card-text">
                  {book.author_name && <strong>Author: </strong>}{book.author_name?.join(', ')}
                </p>
                <p className="card-text">
                  {book.first_publish_year && <strong>First Published: </strong>}{book.first_publish_year}
                </p>
                <p className="card-text">
                  {book.edition_count && <strong>Editions: </strong>}{book.edition_count}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}