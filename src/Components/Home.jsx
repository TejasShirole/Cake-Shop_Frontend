import axios from "axios";
import { useEffect, useState } from "react";
import '../Styles/Home.css';
import { Link } from "react-router-dom";

function Home({cart, handleAddToCart, searchTerm }) {
    const [cakes, setCakes] = useState([]);

    useEffect(() => {
        axios.get('https://cake-shop-backend-0cay.onrender.com/cakes')
        .then((res) => setCakes(res.data));
    }, [searchTerm]);

    return (
        <div className="home-container">
            <h1 className="home-title">Welcome to Our Cake Shop</h1>
            <div className="cake-grid">
                {cakes.filter((item) => searchTerm.trim() === "" ? true : item.name.toLowerCase().includes(searchTerm.toLowerCase())).map((cake) => (
                <div className="cake-card" key={cake.id}>
                    <Link to={`/cake/${cake.id}`}><img src={cake.image} alt={cake.name}/></Link>
                    <div className="cake-info">
                        <h3>{cake.name}</h3>
                        <p className="cake-description">{cake.description}</p>
                        <p className="cake-price">${cake.price}</p>
                        <Link to={`/order/${cake.id}`}>
                        <button className="order-btn">Order Now</button>
                        </Link>
                        <button className="add-cart-btn" onClick={() => handleAddToCart(cake)}>Add to Cart</button>
                    </div>
                </div>
            ))}
            </div>
        </div>
    );
}

export default Home;