import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import '../Styles/Navbar.css';
import { FaBars, FaShoppingCart, FaTimes, FaUserCircle } from "react-icons/fa";
import { useState } from "react";
import axios from "axios";
import { auth } from "./Firebase";
import RightSidebar from "./RightSidebar";

function Navbar({ cart, searchTerm, setSearchTerm }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [suggestions, setSuggestions] = useState([]);
    const customerUser = auth.currentUser;
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem('isAdmin');
        logout();
        navigate('/');
        setIsMenuOpen(false);
    };
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    }
    const handleSearchChange = async (e) => {
        const value = e.target.value;
        setSearchTerm(value);

        if (value.trim() !== "") {
            try {
                const res = await axios.get(`https://cake-shop-backend-0cay.onrender.com/cakes?name_likes=${value}`);
                setSuggestions(res.data);
            } catch (err) {
                console.error("Search error:", err);
            }
        } else {
            setSuggestions([]);
        }
    };

    return (
        <>
            <nav className="navbar">
                <div className="navbar-container">
                    <div className="logo-search-wrapper">
                        {/* Logo */}
                        <Link to="/" className="navbar-logo"><img className="logo-img" src="image1.png" alt="CakeShop Logo" width={70} height="auto"/></Link>
                        {/* Search Bar */}
                        <div className="search-wrapper">
                            <input className="navbar-search" type="text" placeholder="Search cakes..." value={searchTerm} onChange={handleSearchChange} />
                            {searchTerm && (
                                <button className="reset-button" onClick={() => {setSearchTerm(''); setSuggestions([]); navigate('/');}}>X</button>
                            )}
                            {searchTerm.trim() !== "" && (
                                <ul className="suggestion-list">
                                    {suggestions
                                        .filter(cake => cake.name.toLowerCase().includes(searchTerm.toLowerCase()))
                                        .map(cake => (
                                            <li key={cake.id}><Link to={`/cake/${cake.id}`} className="suggestion-link" 
                                            onClick={() => {setSearchTerm(cake.name); setSuggestions([]);}}>{cake.name}</Link></li>
                                        ))}
                                </ul>
                            )}
                        </div>
                    </div>
                    {/* Hambutger Button */}
                    <button className="menu-toggle" onClick={toggleMenu} aria-label="Menu">
                        {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                    </button>

                    <div className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
                        {/* Home */}
                        <Link to="/" className="navbar-link" onClick={() => setIsMenuOpen(false)}>Home</Link>
                        {/* Admin Panel */}
                        {user?.role === "admin" && (<Link to="/admin" className="navbar-link" onClick={() => setIsMenuOpen(false)}>Admin</Link>)}
                        {/* Cart */}
                        <div>
                            <Link to="/cart" className="cart-icon-wrapper">
                                <FaShoppingCart size={24} className="cart-icon" />
                                {cart.length > 0 && (<span className="cart-badge">{cart.length}</span>)}
                            </Link>
                        </div>
                        {/*  Login / Logout */}
                        <div>
                            {user ? (
                                <button onClick={handleLogout} className="navbar-button">Logout</button>
                            ) : (
                                <Link to="/login" className="navbar-button" onClick={() => setIsMenuOpen(false)}>Login</Link>
                            )}
                        </div>
                        {/* Profile Icon*/}
                        <div onClick={() => setIsSidebarOpen(true)}>
                            <FaUserCircle className={`profile-icon ${customerUser ? "signed-in" : "not-signed-in"}`} size={24} />
                        </div>
                    </div>
                </div>
            </nav>
            {/* Sidebar */}
            <RightSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} user={customerUser} />
        </>
    );
};

export default Navbar;