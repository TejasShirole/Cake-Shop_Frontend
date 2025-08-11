import { useNavigate } from "react-router-dom";
import { auth } from "./Firebase";
import { useEffect } from "react";

function Profile() {
    const navigate = useNavigate();
    const user = auth.currentUser;

    useEffect(() => {
        if (!user) {
            navigate("/signin")
        }
    }, [user]);

    const handleLogout = async () => {
        await auth.signOut();
        navigate("/signin");
    };

    if (!user) {
        return <h2>Please log in to view your profile.</h2>
    }

    return (
        <div>
            <h2>Welcome, {user?.displayName || user?.email}</h2>
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
}

export default Profile;