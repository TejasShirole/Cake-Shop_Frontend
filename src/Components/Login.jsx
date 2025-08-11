import React, {useState} from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../Context/AuthContext";
import { toast } from "react-toastify";
import '../Styles/Login.css';

const Login = () => {
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [role,setRole]=useState("");
    const {login} =useAuth();
    const navigate=useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!email || !password || !role) {
            toast.error("All fields are required!");
            return;
        }
        try {
            const res = await axios.get("https://cake-shop-backend-0cay.onrender.com/users", {
                params: {email, password, role}
            });
            if (res.data.length > 0) {
                const user = res.data[0];
                await login(user);
                toast.success(`Logged in as ${user.role}`);
                localStorage.setItem("isAdmin", user.role === "admin" ? "true" : "false");
                navigate(user.role === "admin" ? "/admin" : "/products");
            } else {
                toast.error("Invalid credentials or role");
            }
        } catch (err) {
            console.error("Login error", err);
            toast.error("Login falied");
            
        }
    };

    return (
        <div className="login-container">
            <form className="login-box" onSubmit={handleLogin}>
                <h2>Login Email</h2>
                <input placeholder="Enter email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
                <input placeholder="Enter password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
                <select value={role} onChange={(e) => setRole(e.target.value)}>
                    <option value="">Select Role</option>
                    <option value="admin">Admin</option>
                    <option value="user">User</option>
                </select>
                
                <button type="submit">Login</button>
            </form>
        </div>
    );
};

export default Login;