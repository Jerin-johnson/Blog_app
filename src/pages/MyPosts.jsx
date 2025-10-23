import { collection, deleteDoc, doc, getDocs, query, where } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { useNavigate } from "react-router-dom";
import "./myPosts.css"; 
import Swal from "sweetalert2";


const MyPosts = () => {
  const [posts, setPosts] = useState([]);
  let navigate = useNavigate();

  useEffect(() => {
    if (!auth?.currentUser?.displayName) {
      navigate("/login");
      return;
    }
    const fetchData = async () => {
      try {
        const q = query(
          collection(db, "posts"),
          where("author.id", "==", auth.currentUser.uid)
        );

        let result = await getDocs(q);
        const myPosts = result.docs.map((docu) => ({
          id: docu.id,
          ...docu.data(),
        }));
        setPosts(myPosts);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);

  const handleDelete = async (id) => {
   
     let result = await Swal.fire({
  title: "Are you sure?",
  text: "You won’t be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonText: "Yes, delete it!",
   });

   if(result.isConfirmed)
   {
    try {

        await deleteDoc(doc(db, "posts", id));
        setPosts(posts.filter((post) => post.id !== id));

        Swal.fire("Deleted!", "Your post has been deleted.", "success");

    } catch (error) {
     Swal.fire({
     icon: 'error',       
     title: 'Oops...',    
    text: 'Something went wrong!' + error, 
    });
   
    }
   }
   
  };

  return (
    <div className="my-posts-container">
      <h2 className="my-posts-title">My Blog Posts</h2>

      <div className="my-posts-list">
        {posts.length > 0 ? (
          posts.map((post) => (
            <div className="my-post-card" key={post.id}>
              <div className="my-post-header">
                <h3 className="my-post-title">{post.title}</h3>
                <div className="my-post-actions">
                  <button
                    className="edit-btn"
                    onClick={() => navigate(`/edit/${post.id}`)}
                  >
                    ✏️
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(post.id)}
                  >
                    🗑️
                  </button>
                </div>
              </div>

              <p className="my-post-desc">{post.description}</p>
              <small className="my-post-author">{post.author.name}</small>
            </div>
          ))
        ) : (
          <p className="no-posts-text">No posts yet 😢</p>
        )}
      </div>
    </div>
  );
};

export default MyPosts;
