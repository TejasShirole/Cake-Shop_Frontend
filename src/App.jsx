import { Route, Routes, Navigate } from "react-router-dom";
import Home from "./Components/Home";
import Login from "./Components/Login";
import Admin from "./Components/Admin";
import Navbar from "./Components/Navbar";
import ProtectedRoute from "./Components/ProtectedRoute";
import { useAuth } from "./Context/AuthContext";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import './Styles/Toast.css';
import { useState } from "react";
import Cart from "./Components/Cart";
import CakeDetails from "./Components/CakeDetails";
import SignIn from "./Components/SignIn";
import SignUp from "./Components/SignUp";
import Profile from "./Components/Profile";
import Footer from "./Components/Footer";
import OrderForm from "./Components/OrderForm";

function App() {
  const { user } = useAuth();
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const handleAddToCart = (item) =>{
    setCart([...cart, item]);
    toast.success(`${item.name} added to cart!`);
  };
  
  const handleRemoveFromCart = (index) => {
    const removedItem = cart[index];
    const updatedCart = cart.filter((_,i) => i !== index);
    setCart(updatedCart);
    if (removedItem?.name) {
      toast.info(`${removedItem.name} removed from cart!`);
    } else {
      toast.info("Item removed from cart!");
    }
  };

  return (
    <>
      <ToastContainer position="top-right" autoClose={2000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false}
       pauseOnFocusLoss draggable pauseOnHover theme="light"/>

      <Navbar cart={cart} searchTerm={searchTerm} setSearchTerm={setSearchTerm} openSidebar={()=>setShowSideBar(true)}/>
      <Routes>
        <Route path="/" element={<Home cart={cart} handleAddToCart={handleAddToCart} searchTerm={searchTerm}/>}/>
        <Route path="/admin" element={
            user?.role === "admin" ? (
              <ProtectedRoute>
                <Admin/>
              </ProtectedRoute>
            ) : (
              <Navigate to="/"/>
            )
        }/>
        <Route path="/cart" element={<Cart cartItems={cart} removeFromCart={handleRemoveFromCart}/>}/>
        <Route path="/login" element={!user ? <Login/> : <Navigate to="/"/>}/>  
        <Route path="/cake/:id" element={<CakeDetails/>}/>
        <Route path="/signin" element={<SignIn/>}/>
        <Route path="/signup" element={<SignUp/>}/>
        <Route path="/profile" element={<Profile/>}/>
        <Route path="/order/:id" element={<OrderForm cake={{name: "Custom Cake"}}/>}/>
      </Routes>

      <Footer/>
    </>
  );
};

export default App;
