import React, { useEffect } from "react";
import "./Login.css";
import { FcGoogle } from "react-icons/fc"; 
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context";



const Login = () => {


    const navigate = useNavigate();
    const {setUser} = useAuth();
    const user = localStorage.getItem("user");
    
  const handleGoogleLogin = async () => {
    try {
        let data = await signInWithPopup(auth,provider);
        localStorage.setItem("user",data.user);
        setUser(data.user.displayName);
          navigate("/");
        
    } catch (error) {
        localStorage.setItem("user",null);
        console.log(error)
    }
    }

    useEffect(()=>{
        if(auth?.currentUser?.displayName)
        {
            navigate("/")
        }
    });

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Welcome Back 👋</h2>
        <p>Sign in using your Google account</p>

        <button className="google-btn" onClick={handleGoogleLogin}>
          <FcGoogle className="google-icon" />
          Continue with Google
        </button>
      </div>
    </div>
  );
};

export default Login;
