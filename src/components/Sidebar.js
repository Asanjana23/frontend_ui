import React from 'react';

const Sidebar = ({ show }) => {
  return (
    <div className={`sidebar ${!show ? "mobile-hidden d-lg-block" : ""}`}>
      <h4>Menu</h4>
      <a href="#featured">Featured</a>
      <a href="#popular">Popular</a>
      <a href="#new">New Arrivals</a>
      <a href="#contact">Contact</a>
    </div>
  );
};

export default Sidebar;
