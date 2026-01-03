import React, { useContext, useState } from 'react';
import './Navbar.css';
import { assets } from './../../assets/assets';
import { Link, useNavigate } from 'react-router-dom';
import { StoreContext } from './../context/StoreContext';



const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState('home');
  const { getTotalCartAmount, token, setToken } = useContext(StoreContext);
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    navigate("/");
  };

  // smooth scroll handler for internal sections
  const handleScroll = (sectionId, menuName) => {
    setMenu(menuName);
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className='navbar'>
      <Link to='/'>
        <img src={assets.logo} alt="HungryHub Logo" className='logo' />
      </Link>

      <ul className="navbar-menu">
        <Link 
          to='/' 
          onClick={() => setMenu('home')} 
          className={menu === 'home' ? 'active' : ''}
        >
          Home
        </Link>

        <button 
          onClick={() => handleScroll('explore-menu', 'menu')} 
          className={menu === 'menu' ? 'active' : ''}
        >
          Menu
        </button>

        {/* <button 
          onClick={() => handleScroll('app-download', 'mobile-app')} 
          className={menu === 'mobile-app' ? 'active' : ''}
        >
          Mobile App
        </button> */}

        <button 
          onClick={() => handleScroll('footer', 'contact-us')} 
          className={menu === 'contact-us' ? 'active' : ''}
        >
          Contact Us
        </button>
      </ul>

      <div className="navbar-right">
        <div className="navbar-search-icon">
          <Link to='/cart'>
            <img src={assets.basket_icon} alt="Cart" />
          </Link>
          <div className={getTotalCartAmount() === 0 ? '' : 'dot'}></div>
        </div>

        {!token ? (
          <button onClick={() => setShowLogin(true)}>Sign In</button>
        ) : (
          <div className='navbar-profile'>
            <img src={assets.profile_icon} alt="Profile" />
            <ul className="nav-profile-dropdown">
              <li onClick={() => navigate('/myorders')}>
                <img src={assets.bag_icon} alt="Orders" />
                <p>Orders</p>
              </li>
              <hr />
              <li onClick={logout}>
                <img src={assets.logout_icon} alt="Logout" />
                <p>Logout</p>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;