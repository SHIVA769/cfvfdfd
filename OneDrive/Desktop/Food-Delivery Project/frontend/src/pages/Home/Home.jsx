import React, { useState } from 'react';
import './Home.css';
import Header from '../../components/Header/Header';
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu';
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay';
import AppDownload from '../../components/AppDownload/AppDownload';

const Home = () => {
  const [category, setCategory] = useState('All');

  return (
    <div>
      {/* Header Section */}
      <Header setCategory={setCategory} />

      {/* Sidebar + Food List Layout */}
      <div className="menu-container">
        <div className="sidebar-menu" id="explore-menu">
          <ExploreMenu category={category} setCategory={setCategory} />
        </div>
        <div className="food-section">
          <FoodDisplay category={category} />
        </div>
      </div>

      {/* App Download Section */}
      <AppDownload />
    </div>
  );
};

export default Home;
