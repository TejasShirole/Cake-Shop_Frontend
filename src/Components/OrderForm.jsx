import { useState } from "react";
import '../Styles/OrderForm.css';
import { toast } from "react-toastify";

function OrderForm({ cake }) {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        address: "",
        quantity: 1,
        message: ""
    });
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        toast.success(`Order placed for ${cake.name}!`);
    };

    return (
        <>
        <div className="order-form-container">
            <h2>Order {cake.name}</h2>
            <form onSubmit={handleSubmit}>
                <label>Your Name:</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required />

                <label>Phone Number:</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} minLength="10" maxLength="12" required />

                <label>Delivery Address:</label>
                <textarea name="address" value={formData.address} onChange={handleChange} required></textarea>

                <label>Quantity:</label>
                <input type="number" name="quantity" min="1" value={formData.quantity} onChange={handleChange}/>

                <label>Message on Cake (Optional):</label>
                <input type="text" name="meggage" value={formData.message} onChange={handleChange}/>

                <button type="submit">Place Order</button>
            </form>
        </div>
        </>
    );
}

export default OrderForm;