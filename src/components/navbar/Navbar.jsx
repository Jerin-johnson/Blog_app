import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase";
import "./nabar.css";

const Navbar = () => {
  const {  setUser } = useAuth();
  const navigate = useNavigate();

  function logout() {
    signOut(auth).then(()=>{
            setUser(null);
           localStorage.setItem("user", null);
          navigate("/login");

    })

  }

  return (
    <>
      <div>
        
          <nav className="navbar">
            <Link className="nav-link" to="/">
              Home
            </Link>
            {auth?.currentUser?.displayName ? (
              <button onClick={logout}>Logout</button>
            ) : (
              <Link className="nav-link" to="/login">
                Login
              </Link>
            )}
            <Link className="nav-link" to="/about">
              About
            </Link>
            {auth?.currentUser?.displayName && <Link className="nav-link" to="/create">
              Create Post
            </Link>}
            {auth?.currentUser?.displayName && <Link className="nav-link" to={"/myposts"}>
              User : {auth?.currentUser?.displayName ? auth?.currentUser?.displayName : "Not logged in"} posts
            </Link>
              }         
            
          </nav>

      </div>
    </>
  );
};

export default Navbar;
