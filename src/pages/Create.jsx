import React, { useEffect, useState } from "react";
import "./create.css";
import { collection, addDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


const Create = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  let navigate = useNavigate();

  const postRefDb = collection(db,"posts")

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addDoc(postRefDb,{
        title,
        description,
        author :{
            name :auth?.currentUser?.displayName,
            id:auth?.currentUser?.uid
        } 
    })

    toast.success("added successfully")
    navigate("/")
  
  };

  useEffect(()=>{
    if(!auth?.currentUser?.displayName) navigate("/login")
  })

  return (
    <div className="create-container">
      <h2 className="create-title">Create New Post </h2>

      <form className="create-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter post title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="input-field"
          required
        />

        <textarea
          placeholder="Write your post description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="textarea-field"
          rows="6"
          required
        ></textarea>

        <button type="submit" className="submit-btn">
          Add Post
        </button>
      </form>
       {/* <ToastContainer position="top-center" autoClose={3000} /> */}
    </div>
  );
};

export default Create;
