import { signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "./Firebase";
import '../Styles/Auth.css';

function SignIn() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSignIN = async (e) => {
        e.preventDefault();
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;
            localStorage.setItem("customUser", JSON.stringify({
                uid: user.uid,
                email: user.email,
            }));
            navigate("/");
        } catch (err) {
            alert(err.message);
        }
    };

    return (
        <div className="auth-container">
            <h2 className="auth-title">Sign Ip</h2>
            <form className="auth-form" onSubmit={handleSignIN}>
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}/>
                <input type="password" placeholder="password" value={password} onChange={(e) => setPassword(e.target.value)}/>
                <button type="submit">Sign In</button>
            </form>
            <div className="auth-link">
                Don't have an account? <Link to="/signup">SignUp</Link>
            </div>
        </div>
    );
}

export default SignIn;