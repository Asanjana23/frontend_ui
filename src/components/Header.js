import React from 'react';

const Header = ({ toggleSidebar }) => {
  return (
    <div className="header d-flex justify-content-between align-items-center">
      <span>📚 Open Library</span>
      <div>
        <nav className="d-none d-lg-inline">
          <a href="#books">Books</a>
          <a href="#authors">Authors</a>
          <a href="#categories">Categories</a>
        </nav>
        <span className="hamburger d-lg-none" onClick={toggleSidebar}>☰</span>
      </div>
    </div>
  );
};

export default Header;
