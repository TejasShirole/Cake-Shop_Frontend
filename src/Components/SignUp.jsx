import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "./Firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import '../Styles/Auth.css';

function SignUp() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSignUp = async (e) => {
        e.preventDefault();
        try {
            await createUserWithEmailAndPassword(auth, email, password);
            navigate("/profile");
        } catch (err) {
            alert(err.message);
        }
    };

    return (
        <div className="auth-container signup-page">
            <h2 className="auth-title">Sign Up</h2>
            <form className="auth-form" onSubmit={handleSignUp}>
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}/>
                <input type="password" placeholder="password" value={password} onChange={(e) => setPassword(e.target.value)}/>
                <button type="submit">Create Account</button>
            </form>
            <div className="auth-link">
                Already have an account? <Link to="/signin">Sign In</Link>
            </div>
        </div>
    );
}

export default SignUp;