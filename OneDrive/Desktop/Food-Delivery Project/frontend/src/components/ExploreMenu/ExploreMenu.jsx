import React from 'react';
import './ExploreMenu.css';
import { menu_list } from '../../assets/assets';

const ExploreMenu = ({ category, setCategory }) => {
  return (
    <div className="sidebar-menu">
      <h2 className="sidebar-title">Explore Menu</h2>
      <div className="sidebar-menu-list">
        {menu_list.map((item, index) => (
          <div
            onClick={() =>
              setCategory((prev) =>
                prev === item.menu_name ? 'All' : item.menu_name
              )
            }
            key={index}
            className={`sidebar-menu-item ${
              category === item.menu_name ? 'active' : ''
            }`}
          >
            <img src={item.menu_image} alt={item.menu_name} />
            <span>{item.menu_name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExploreMenu;
