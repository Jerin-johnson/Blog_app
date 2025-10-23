import React, { useEffect, useState } from "react";
import "./create.css";
import {  getDoc,doc,updateDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";


const Edit = () => {
    const {id} = useParams();
  const [title,setTitle] = useState("");
  const [description,setDescription] = useState("");

  let navigate = useNavigate();



  const handleSubmit = async (e) => {
    e.preventDefault();
    const docRef = doc(db, "posts", id);
     await updateDoc(docRef, {
      title,
      description
    });

    toast.success("Edited successfully")
    navigate("/myposts")
  
  };

  useEffect(()=>{
    if(!auth?.currentUser?.displayName) navigate("/login");

    async function fectPost(){
        const docRef = doc(db, "posts", id);
        const docSnap = await getDoc(docRef);
         const data = docSnap.data();
        setTitle(data.title);
        setDescription(data.description);
        

    }

    fectPost()


  },[])

  return (
    <div className="create-container">
      <h2 className="create-title">Edit Blog post </h2>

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

export default Edit;
