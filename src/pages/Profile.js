import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

export default function Profile() {
  const { id } = useParams();
  const [user, setUser] = useState({});
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const getUser = async () => {
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        email: '', password: ''
      });
    };

    const fetchPosts = async () => {
      const res = await axios.get(`http://localhost:5000/api/posts/user/${id}`);
      setPosts(res.data);
    };

    fetchPosts();
  }, [id]);

  const storedUser = JSON.parse(localStorage.getItem('user'));

  return (
    <div className="container mt-4">
      <h2>{storedUser?.name}'s Profile</h2>
      <p>{storedUser?.bio}</p>
      <hr />
      <h4>Posts</h4>
      {posts.map(post => (
        <div key={post.id} className="card mb-2">
          <div className="card-body">
            <p>{post.content}</p>
            <small>{new Date(post.created_at).toLocaleString()}</small>
          </div>
        </div>
      ))}
    </div>
  );
}