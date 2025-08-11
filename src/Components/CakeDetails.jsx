import React, { useEffect, useState} from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import '../Styles/CakeDetails.css';

function CakeDetails() {
    const { id } = useParams();
    const [cake, setCake] = useState(null);

    useEffect(() => {
        axios.get(`https://cake-shop-backend-0cay.onrender.com/cakes/${id}`).then((res) => 
            setCake(res.data));
    }, [id]);

    if (!cake) return <p>Loading...</p>;

    return (
        <div className="cake-details-card">
            <img src={cake.image} alt={cake.name}/>
            <div className="cake-details-info">
                <h2>{cake.name}</h2>
                <p className="cake-details-desc">{cake.description}</p>
                <p className="cake-details-price"><strong>Price:</strong> ${cake.price}</p>
                <Link to={`/order/${cake}`}>
                <button className="cake-details-btn">Order Now</button>
                </Link>
            </div>
        </div>
    );
}

export default CakeDetails;