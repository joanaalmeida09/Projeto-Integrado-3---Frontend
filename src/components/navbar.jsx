import React, { useEffect, useState } from 'react';
import { FiSearch, FiBell } from 'react-icons/fi';

const Navbar = () => {
  const [roleID, setRoleID] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('userData');
    if (userData) {
      try {
        const parsedUserData = JSON.parse(userData);
        if (parsedUserData?.roleid) {
          console.log('Role ID:', parsedUserData.roleid);
          setRoleID(parsedUserData.roleid);
        }
      } catch (error) {
        console.error('Error parsing userData from localStorage:', error);
      }
    }
  }, []);

  const avatarUrl = "https://i.pinimg.com/736x/5b/51/54/5b5154ffde8b42cf157cbf2cf8add97f.jpg";

  return (
    <nav className="admin-navbar">
      <div className="admin-navbar-left">
        <img
          src="/assets/img/logo.png"
          alt="FinderJob Logo"
          className="admin-logo"
        />
        <div className="search-bar">
          <FiSearch className="search-icon" />
          <input type="text" placeholder="Procura algo..." disabled />
        </div>
      </div>

      <div className="admin-navbar-right">
        <button className="icon-button">
          <FiBell className="notification-icon" />
        </button>

        {roleID === 2 ? (
          <a href="/verPerfilEstudante">
            <img src={avatarUrl} alt="Utilizador" className="avatar-img" />
          </a>
        ) : (
          <img src={avatarUrl} alt="Utilizador" className="avatar-img" />
        )}
      </div>
    </nav>
  );
};

export default Navbar;
