import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import '../Styles/Admin.css';

function Admin() {
    const [cakes, setCakes] = useState([]);
    const [newCake, setNewCake] = useState({name: '', price: '', image: '', description: ''});
    const [editCakedId, setEditCakedId] = useState(null);

    useEffect(() => {
        loadCakes();
    }, []);

    const loadCakes = () => {
        axios.get('https://cake-shop-backend-0cay.onrender.com/cakes')
        .then((res) => setCakes(res.data));
    };

    const handleSubmit = () => {
        if (!newCake.name.trim() || !newCake.price.trim() || !newCake.image.trim()) {
            toast.error("Please fill all fields before adding a cake.");
            return;
        }
        if (isNaN(newCake.price)) {
            toast.error("Price must be a number.")
            return;
        }
        if (editCakedId) {
            axios.put(`https://cake-shop-backend-0cay.onrender.com/cakes/${editCakedId}`, newCake).then(() => {
                toast.success("Cake updated!");
                setNewCake({name: '', price: '', image: '', description: ''});
                setEditCakedId(null);
                loadCakes();
            })
        } else {
            axios.post("https://cake-shop-backend-0cay.onrender.com/cakes", newCake).then(() => {
                toast.success("Cake added successfuly!");
                setNewCake({name: '', price: '', image: '', description: ''});
                loadCakes();
            });
        }
    };

    const handleEdit = (cake) => {
        setNewCake({name: cake.name, price: cake.price, image: cake.image, description: cake.description});
        setEditCakedId(cake.id);
    }

    const deleteCake = (id) => {
        axios.delete(`https://cake-shop-backend-0cay.onrender.com/cakes/${id}`)
        .then(() => {
            loadCakes();
            toast.info('Cake deleted.');
        });
    };

    const handleReset = () => {
        setNewCake({name: '', price: '', image: '', description: ''});
        setEditCakedId(null);
    };

    return (
        <div className="admin-panel">
            <h2>Admin Panel</h2>
            <div className="add-cake-form">
                <input placeholder="Name" type="text" value={newCake.name} onChange={(e) => setNewCake({...newCake, name: e.target.value})}/>
                <input placeholder="Price" value={newCake.price} onChange={(e) => setNewCake({...newCake, price: e.target.value})}/>
                <input placeholder="Image URL" value={newCake.image} onChange={(e) => setNewCake({...newCake, image: e.target.value})}/>
                <input placeholder="Add cake Details" value={newCake.description} onChange={(e) => setNewCake({...newCake, description: e.target.value})}/>
                
                <button onClick={handleSubmit} className="add-button">{editCakedId ? "Update Cake" : "Add Cake"}</button>
                {(newCake.name || newCake.price || newCake.image) && (
                    <button onClick={handleReset} className="adm-reset-button">Reset</button>)}
            </div>

            <h3>Cake List</h3>
            <ul className="cake-list">
                {cakes.map((cake) => (
                    <li key={cake.id} className="cake-item">
                        <img src={cake.image} alt={cake.name} className="cake-image"/>
                        <div className="cake-details">
                            <p className="cake-name">{cake.name}</p>
                            <p className="cake-description">{cake.description}</p>
                            <p className="cake-price">${cake.price}</p>
                        </div>
                        <button onClick={() => handleEdit(cake)} className="edit-button">Edit</button>
                        <button onClick={() => deleteCake(cake.id)} className="remove-button">Remove</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Admin;