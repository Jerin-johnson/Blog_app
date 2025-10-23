import { collection, getDocs } from 'firebase/firestore';
import React, { useEffect, useState } from 'react'
import { db } from '../firebase';
import './home.css'

const Home = () => {

    const [posts,setPosts] = useState([]);

    useEffect(() => {
    const fetchPosts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "posts"));
        const postsData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setPosts(postsData);
      } catch (error) {
        console.error("Error fetching posts: ", error);
      }
    };

    fetchPosts();
  }, []);


   return (
    <div className="home-container">
      <h2 className="home-title">All Blog Posts 📚</h2>

      <div className="posts-list">
        {posts.length > 0 ? (
          posts.map((post) => (
            <div className="post-card" key={post.id}>
              <h3>{post.title}</h3>
              <p>{post.description}</p>

                <small>
                  {post.author.name}
                </small>
            </div>
          ))
        ) : (
          <p>No posts yet 😢</p>
        )}
      </div>
    </div>
  );
};



export default Home
