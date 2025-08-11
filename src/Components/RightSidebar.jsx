import React from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { auth } from './Firebase';
import '../Styles/RightSidebar.css';

function RightSidebar({ isOpen, onClose, user }) {
    const navigate = useNavigate();

    const handleLogout = async () => {
        await auth.signOut();
        onClose();
        navigate("./signin");
    };
    const handleOverlayClick = (e) => {
        if (e.target.classList.contains("sidebar-overlay")) {
            onClose();
        }
    };
    if (!isOpen) return null;
  return (
    <div className="sidebar-overlay" onClick={handleOverlayClick}>
        <div className="right-sidebar">
            <button className='close-btn' onClick={onClose}>x</button>
            <h2>Welcome, <br/> {user?.displayName || user?.email}</h2>

            <ul className='sidebar-links'>
                <li><Link to='/profile' onClick={onClose}>View Profile</Link></li>
                <li><Link to='/setting' onClick={onClose}>Setting</Link></li>
                {user ? ( 
                    <li><button onClick={handleLogout}>Logout</button></li> 
                ) : <li><Link to="/signin">SignIn</Link></li>}
            </ul>
        </div>
    </div>
  );
}

export default RightSidebar;