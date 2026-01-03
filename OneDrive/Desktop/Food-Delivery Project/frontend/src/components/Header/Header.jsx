import React from 'react';
import './Header.css';

const Header = ({ setCategory }) => {

  const handleViewMenu = () => {
    setCategory('menu'); // change category if needed
    const section = document.getElementById('explore-menu');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className='header'>
      <div className="header-contents">
        <h2>Order tasty dishes in just a click</h2>
        <p>Taste happiness in every bite — fast, fresh, and delicious.</p>
        {/* <button onClick={handleViewMenu}>View Our Menu</button> */}
      </div>
    </div>
  );
};

export default Header;
