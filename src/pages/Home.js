import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import '../App.css';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState('');
  const user = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();

  const fetchPosts = async () => {
    const res = await axios.get('http://localhost:5000/api/posts');
    setPosts(res.data);
  };

  useEffect(() => {
    if (!user) return navigate('/login');
    fetchPosts();
  }, []);

  const createPost = async () => {
    if (!content.trim()) return;
    await axios.post('http://localhost:5000/api/posts/create', {
      userId: user.id,
      content
    });
    setContent('');
    fetchPosts();
  };

  return (
    <div className="landing-container">
      <video autoPlay loop muted className="background-video">
        <source src="/videos/v1.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="overlay">
        <Header />

        <div className="container mt-5 text-white">
          <h2>Welcome, {user?.name} 👋</h2>
          <p className="lead">Share what you're working on today...</p>

          <textarea
            className="form-control my-3"
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder="What's on your mind?"
          />
          <button className="btn btn-light mb-4" onClick={createPost}>Post</button>

          <div className="card-columns">
            {posts.map(post => (
              <div key={post.id} className="card bg-light text-dark mb-3">
                <div className="card-body">
                  <h5 className="card-title">{post.name}</h5>
                  <p className="card-text">{post.content}</p>
                  <p className="card-text">
                    <small className="text-muted">{new Date(post.created_at).toLocaleString()}</small>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
}